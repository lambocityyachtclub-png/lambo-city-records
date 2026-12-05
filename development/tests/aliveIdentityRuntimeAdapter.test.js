import test from "node:test";
import assert from "node:assert/strict";
import {
  createCompanionPolicy,
  createPersonalIdentity,
  canAccessIdentity
} from "../../alive/identity/identityContract.js";
import { createIdentityRuntimeAdapter } from "../../alive/runtime/identityRuntimeAdapter.js";

function makeIdentity(options = {}) {
  return createPersonalIdentity({
    identityId: "identity-hero-001",
    ownerId: "owner-1",
    displayName: "HERO",
    characterForm: options.characterForm || "digital-human",
    modelRef: options.modelRef === undefined ? "existing:hero-model" : options.modelRef,
    grants: options.grants || []
  });
}

function makeService(identity, options = {}) {
  const calls = [];
  return {
    calls,
    async get(request) {
      calls.push(request);
      if (request.identityId !== identity.identityId) return null;
      if (options.enforceAccess !== false && !canAccessIdentity(identity, request.actorId, request.requiredRole)) {
        const error = new Error("Identity access denied.");
        error.code = "ALIVE_IDENTITY_ACCESS_DENIED";
        throw error;
      }
      return identity;
    }
  };
}

test("owner binding returns the exact existing model object without cloning", async () => {
  const identity = makeIdentity();
  const identityService = makeService(identity);
  const existingHero = { name: "existing-live-HERO", hostOwned: true };
  const resolverCalls = [];
  const adapter = createIdentityRuntimeAdapter({
    identityService,
    resolveExistingModel: async (modelRef, context) => {
      resolverCalls.push({ modelRef, context });
      return existingHero;
    }
  });

  const binding = await adapter.resolve({
    actorId: "owner-1",
    identityId: "identity-hero-001"
  });

  assert.strictEqual(binding.character.visual, existingHero);
  assert.equal(binding.character.modelRef, "existing:hero-model");
  assert.equal(binding.character.form, "digital-human");
  assert.equal(binding.role, "owner");
  assert.equal(binding.companionPolicy.mode, "owner-directed");
  assert.equal(binding.permissions.canManageIdentity, true);
  assert.deepEqual(identityService.calls, [{
    actorId: "owner-1",
    identityId: "identity-hero-001",
    requiredRole: "viewer"
  }]);
  assert.deepEqual(resolverCalls, [{
    modelRef: "existing:hero-model",
    context: {
      identityId: "identity-hero-001",
      characterForm: "digital-human",
      ownerId: "owner-1"
    }
  }]);
});

test("digital-human and stylized identities use the same host resolver boundary", async () => {
  const visual = { hostOwned: true };
  for (const characterForm of ["digital-human", "stylized"]) {
    const identity = makeIdentity({
      characterForm,
      modelRef: "existing:" + characterForm
    });
    let resolvedForm = null;
    const adapter = createIdentityRuntimeAdapter({
      identityService: makeService(identity),
      resolveExistingModel: async (_modelRef, context) => {
        resolvedForm = context.characterForm;
        return visual;
      }
    });
    const binding = await adapter.resolve({
      actorId: "owner-1",
      identityId: identity.identityId
    });
    assert.equal(resolvedForm, characterForm);
    assert.strictEqual(binding.character.visual, visual);
  }
});

test("uninvited actors are rejected before the host model resolver runs", async () => {
  const identity = makeIdentity();
  let resolverCalls = 0;
  const adapter = createIdentityRuntimeAdapter({
    identityService: makeService(identity, { enforceAccess: false }),
    resolveExistingModel: async () => {
      resolverCalls += 1;
      return { name: "must-not-load" };
    }
  });

  await assert.rejects(
    adapter.resolve({ actorId: "visitor-2", identityId: identity.identityId }),
    error => error.code === "ALIVE_IDENTITY_ACCESS_DENIED"
  );
  assert.equal(resolverCalls, 0);
});

test("invited viewers can resolve the existing object without receiving owner controls", async () => {
  const identity = makeIdentity({
    grants: [{ subjectId: "invited-visitor", role: "viewer", permissions: ["view"] }]
  });
  const visual = { name: "existing-live-HERO" };
  const adapter = createIdentityRuntimeAdapter({
    identityService: makeService(identity),
    resolveExistingModel: async () => visual
  });

  const binding = await adapter.resolve({
    actorId: "invited-visitor",
    identityId: identity.identityId
  });

  assert.equal(binding.role, "viewer");
  assert.strictEqual(binding.character.visual, visual);
  assert.equal(binding.permissions.canManageIdentity, false);
  assert.equal(binding.permissions.canManagePermissions, false);
  assert.equal(binding.permissions.canSelectCompanionPolicy, false);
});

test("only the personal owner may select an assisted or autonomous Companion policy", async () => {
  const identity = makeIdentity({
    grants: [{ subjectId: "invited-editor", role: "editor", permissions: ["view", "edit-appearance"] }]
  });
  const policy = createCompanionPolicy({
    identityId: identity.identityId,
    mode: "autonomous",
    mayActWhenOwnerAway: true,
    capabilities: ["prepare-owner-approved-work"]
  });
  const adapter = createIdentityRuntimeAdapter({
    identityService: makeService(identity),
    resolveExistingModel: async () => ({ name: "existing-live-HERO" })
  });

  await assert.rejects(
    adapter.resolve({
      actorId: "invited-editor",
      identityId: identity.identityId,
      requiredRole: "editor",
      companionPolicy: policy
    }),
    error => error.code === "ALIVE_RUNTIME_OWNER_REQUIRED"
  );

  const ownerBinding = await adapter.resolve({
    actorId: "owner-1",
    identityId: identity.identityId,
    companionPolicy: policy
  });
  assert.equal(ownerBinding.companionPolicy.mode, "autonomous");
  assert.equal(ownerBinding.companionPolicy.mayActWhenOwnerAway, true);
  assert.equal(ownerBinding.companionPolicy.requireOwnerApprovalForExternalActions, true);
  assert.equal(ownerBinding.companionPolicy.mayShareMemories, false);
});

test("Companion policy must match the identity and pass the shared validator", async () => {
  const identity = makeIdentity();
  const adapter = createIdentityRuntimeAdapter({
    identityService: makeService(identity),
    resolveExistingModel: async () => ({ name: "existing-live-HERO" })
  });

  await assert.rejects(
    adapter.resolve({
      actorId: "owner-1",
      identityId: identity.identityId,
      companionPolicy: createCompanionPolicy({
        identityId: "different-identity",
        mode: "assisted"
      })
    }),
    error => error.code === "ALIVE_RUNTIME_COMPANION_ID_MISMATCH"
  );

  await assert.rejects(
    adapter.resolve({
      actorId: "owner-1",
      identityId: identity.identityId,
      companionPolicy: {
        ...createCompanionPolicy({ identityId: identity.identityId, mode: "autonomous" }),
        mayChangePermissions: true
      }
    }),
    error => error.code === "ALIVE_RUNTIME_COMPANION_POLICY_INVALID"
  );
});

test("ambiguous duplicate delegated grants fail closed before model resolution", async () => {
  const identity = makeIdentity({
    grants: [
      { subjectId: "visitor-3", role: "viewer", permissions: ["view"] },
      { subjectId: " visitor-3 ", role: "editor", permissions: ["view", "edit-appearance"] }
    ]
  });
  let resolverCalls = 0;
  const adapter = createIdentityRuntimeAdapter({
    identityService: makeService(identity, { enforceAccess: false }),
    resolveExistingModel: async () => {
      resolverCalls += 1;
      return { name: "must-not-load" };
    }
  });

  await assert.rejects(
    adapter.resolve({
      actorId: "visitor-3",
      identityId: identity.identityId
    }),
    error => error.code === "ALIVE_RUNTIME_IDENTITY_INVALID"
  );
  assert.equal(resolverCalls, 0);
});

test("missing or unresolved model references fail closed", async () => {
  const missingReference = makeIdentity({ modelRef: null });
  const missingAdapter = createIdentityRuntimeAdapter({
    identityService: makeService(missingReference),
    resolveExistingModel: async () => ({ name: "unused" })
  });
  await assert.rejects(
    missingAdapter.resolve({ actorId: "owner-1", identityId: missingReference.identityId }),
    error => error.code === "ALIVE_RUNTIME_MODEL_REFERENCE_REQUIRED"
  );

  const identity = makeIdentity();
  const unresolvedAdapter = createIdentityRuntimeAdapter({
    identityService: makeService(identity),
    resolveExistingModel: async () => null
  });
  await assert.rejects(
    unresolvedAdapter.resolve({ actorId: "owner-1", identityId: identity.identityId }),
    error => error.code === "ALIVE_RUNTIME_MODEL_NOT_FOUND"
  );
});

test("malformed identities and invalid access roles are rejected", async () => {
  const identity = makeIdentity();
  const adapter = createIdentityRuntimeAdapter({
    identityService: makeService(identity, { enforceAccess: false }),
    resolveExistingModel: async () => ({ name: "unused" })
  });

  await assert.rejects(
    adapter.resolve({ actorId: "owner-1", identityId: identity.identityId, requiredRole: "administrator" }),
    error => error.code === "ALIVE_RUNTIME_ROLE_INVALID"
  );
  await assert.rejects(
    adapter.resolve({ actorId: "owner-1", identityId: "missing-identity" }),
    error => error.code === "ALIVE_RUNTIME_IDENTITY_MISMATCH"
  );
});

test("runtime adapter requires explicit identity and model resolver boundaries", () => {
  assert.throws(
    () => createIdentityRuntimeAdapter({ resolveExistingModel() {} }),
    /owner-scoped identity service/
  );
  assert.throws(
    () => createIdentityRuntimeAdapter({ identityService: { get() {} } }),
    /resolveExistingModel/
  );
});
