# Player Profile, Yacht Club ID, Social Actions & City Phone

## Owner-approved direction

Every player's LAMBO CITY Yacht Club ID / passport identity should be associated with their player profile. Selecting a player's character or profile should open a public-facing character profile with information that player has chosen to share. The profile should present the player's Yacht Club ID/passport identity and verified membership/boarding-pass status without exposing private account details.

The profile should support display name/username, player-selected avatar or character image, player-authored bio and optional public details, Yacht Club ID/passport identity, and verified membership/boarding-pass status. Other-player profiles should offer Follow and Add Friend actions.

The player's email, authentication credentials, passkeys, private account metadata, and private contact details must never appear on public character profiles.

## Current Preview foundation

- The signed-in account reads the existing /api/player/profile response and opens a profile view using the existing username, bio, and avatarImages fields.
- The account exposes entry points for the player's character profile and a creative LAMBO CITY Phone concept.
- The profile view includes a green-and-gold Yacht Club passport identity panel.
- A browser event contract is exposed: dispatch the event named lc-open-character-profile with a profile object to open a character profile. The scene/character selection system still needs a verified integration point before character clicks open it automatically.
- Follow and Add Friend controls are present on other-player profile previews only. They currently provide local visual feedback; they do not send requests or persist social relationships.

## LAMBO CITY Phone concept

The phone is an in-world player hub, not a real phone integration. Preview tiles include My Profile, Yacht Club ID, City Contacts, Messages, City Map, and H.E.R.O Learn. These are creative interface placeholders. Contacts, messaging, maps, push notifications, and learning content are not connected to live services. No phone contacts, address book, device data, or location are read.

## Next engineering requirements before production

1. Add a stable public player ID and a server-backed public profile read model, with field-level visibility controls and privacy-safe defaults.
2. Persist profile edits and player-selected public character/avatar fields using the existing authenticated player identity.
3. Add server-backed follow and friend-request tables/actions, authorization, rate limits, blocking/reporting, and privacy controls. Never trust client-side button state as social relationship state.
4. Connect character selection/click handling to the lc-open-character-profile event or an equivalent typed profile-open interface after auditing the exact interaction owner.
5. Link Yacht Club Passport identity to the same stable player ID. Keep universal first collectible, passport, membership adjudication, and member-only Boarding Pass NFT as distinct states.
6. Connect the phone tiles only as each corresponding service is implemented and privacy-reviewed.

## Safety and release boundaries

- No public profile should reveal login email or private authentication information.
- A follow or friend request must require a signed-in player and server-side authorization.
- The universal first collectible and passport never grant Yacht Club access.
- The exclusive Yacht Club Boarding Pass NFT is issued only after approved membership and authoritative verification.
- Celebrity Country Club access remains a separate undecided policy.
- No wallet, blockchain, NFT mint, token, payment, or membership issuance is activated by this Preview.
- No production deployment or merge is authorized by this milestone.
- Phone UI is a design preview, not a native device integration.
