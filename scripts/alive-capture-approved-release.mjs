#!/usr/bin/env node
import fs from "node:fs/promises";
import { execFileSync } from "node:child_process";

const OWNER = "lambocityyachtclub-png";
const run = (command, args) => execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const input = name => process.env[name] || "";
function required(name) { const value=input(name).trim(); if(!value) throw new Error("Missing required input: "+name); return value; }
function inventory(commit) {
  const rows=run("git",["ls-tree","-r","-z",commit]).split("\0").filter(Boolean);
  const files=rows.map(row=>{const [meta,path]=row.split("\t");const [mode,type,sha]=meta.split(" ");return {mode,type,sha,path};});
  const unsafe=files.find(f=>/(^|\/)\.env($|\/)|(^|\/)\.env\.(?!example$|sample$|template$)[^/]+$/i.test(f.path)||/(^|\/)(id_rsa|id_ed25519|credentials\.json|service-account[^/]*\.json)$/i.test(f.path)||/\.(pem|p12|pfx|key)$/i.test(f.path));
  if(unsafe) throw new Error("Potential secret/private-key path: "+unsafe.path);
  let bytes=0;
  for(const f of files){if(f.type!=="blob")continue;bytes+=Number(run("git",["cat-file","-s",f.sha]));const body=run("git",["cat-file","blob",f.sha]);if(body.startsWith("version https://git-lfs.github.com/spec/v1"))throw new Error("Git LFS object needs separate archival: "+f.path);if(/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_[A-Za-z0-9]{20,}\b|\bxox[baprs]-[A-Za-z0-9-]{20,}\b/.test(body))throw new Error("Potential credential content in: "+f.path);}
  return {treeSha:run("git",["rev-parse",commit+"^{tree}"]),trackedFileCount:files.length,totalTrackedBytes:bytes,secretScan:"passed",gitLfs:"none"};
}
async function main(){
  if(required("GITHUB_ACTOR")!==OWNER) throw new Error("Only the configured repository owner may create an Approved Collection entry.");
  const repo=required("GITHUB_REPOSITORY"), commit=required("INPUT_COMMIT_SHA").toLowerCase(), deploymentId=required("INPUT_DEPLOYMENT_ID"), url=required("INPUT_DEPLOYMENT_URL"), summary=required("INPUT_APPROVAL_SUMMARY");
  if(!/^[a-f0-9]{40}$/.test(commit)) throw new Error("Commit must be a full 40-character SHA.");
  if(!/^https:\/\//i.test(url)) throw new Error("Production deployment URL must be HTTPS.");
  run("git",["cat-file","-e",commit+"^{commit}"]);
  const deployment=JSON.parse(run("gh",["api","repos/"+repo+"/deployments/"+deploymentId]));
  if(deployment.sha!==commit) throw new Error("Deployment record does not point to the supplied commit.");
  if(String(deployment.environment||"").toLowerCase()!=="production") throw new Error("The selected deployment is not production.");
  const statuses=JSON.parse(run("gh",["api","repos/"+repo+"/deployments/"+deploymentId+"/statuses?per_page=100"]));
  const successful=statuses.find(s=>s.state==="success");
  if(!successful) throw new Error("No successful deployment status exists for this deployment.");
  const tree=inventory(commit), now=new Date().toISOString(), id="lambo-city-"+deploymentId+"-"+commit.slice(0,12);
  const manifest={schema:"alive-approved-release",schemaVersion:1,collectionId:"lambo-city-approved",entryId:id,approval:{status:"owner-approved",approver:OWNER,method:"owner-initiated-workflow-dispatch",approvedAt:now,summary},deployment:{provider:"github-vercel-integration",deploymentId:String(deploymentId),environment:"production",url,status:"success"},source:{repository:repo,commitSha:commit,...tree},recovery:{status:"captured-source-only",fullProjectRecoveryReady:false,unverified:["External media/assets","Safe deployment configuration references and runtime settings","External data stores and user-generated runtime data"],restoreTest:"not-yet-performed"},policy:{immutableReference:true,secretsIncluded:false,productionRollbackAuthorized:false}};
  const tag="alive-approved-"+deploymentId+"-"+commit.slice(0,12);
  try{run("git",["rev-parse","--verify","refs/tags/"+tag]);throw new Error("Tag already exists; refusing to overwrite approved history.");}catch(e){if(e.message.includes("refusing to overwrite"))throw e;}
  const body=JSON.stringify(manifest,null,2);
  await fs.writeFile(process.env.RUNNER_TEMP+"/alive-approved-release.json",body+"\n",{mode:0o600});
  run("git",["config","user.name","github-actions[bot]"]);run("git",["config","user.email","41898282+github-actions[bot]@users.noreply.github.com"]);
  run("git",["tag","-a",tag,commit,"-m",body]);run("git",["push","origin","refs/tags/"+tag]);
  run("gh",["release","create",tag,"--title","LAMBO CITY Approved Release "+commit.slice(0,12),"--notes",summary+"\n\nApproved Collection manifest attached. Source-only until full recovery inventory and isolated restore are verified.","--verify-tag","--latest=false"]);
  run("gh",["release","upload",tag,process.env.RUNNER_TEMP+"/alive-approved-release.json#approved-release-manifest.json"]);
  process.stdout.write("Approved Collection source record created: "+tag+"\n");
}
main().catch(error=>{process.stderr.write("Approved Collection capture failed: "+error.message+"\n");process.exitCode=1;});
