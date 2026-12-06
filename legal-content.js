/* ============================================================================
   ConnectFlow Legal, Regulatory, Privacy & Account Safety Library (v26.2)
   Compliant with: India DPDP Act 2023 & DPDP Rules 2025, India IT Act 2000 &
   IT Rules 2021, EU/UK GDPR, California CCPA/CPRA, and App Store Guidelines.
   NOTE: Strictly public user-facing documentation; zero internal tooling info.
   ============================================================================ */

window.CONNECTFLOW_LEGAL_DOCS = {
  privacy: {
    title: "Privacy Policy (DPDP Act 2023, GDPR & CCPA Compliant)",
    updated: "December 6, 2026",
    standaloneUrl: "./privacy-policy.html",
    html: `
      <h3>ConnectFlow Global Privacy Policy</h3>
      <p><strong>Effective Date:</strong> December 6, 2026 &nbsp;|&nbsp; <strong>Applies To:</strong> ConnectFlow Android Application, Progressive Web App, and Official Website.</p>
      <div class="callout-box">
        <strong>Plain-English Privacy Promise:</strong> Your private messages, voice notes, documents, and audio/video calls are protected by end-to-end encryption (Double Ratchet AES-256-GCM). ConnectFlow cannot read your encrypted conversations, cannot listen to your calls, never injects advertisements, and never sells or brokers your personal data to third parties.
      </div>

      <h4>1. Standalone Itemised Data Collection Notice (India DPDP Act 2023, Section 5 &amp; Rule 3)</h4>
      <p>In plain, accessible language, below is the exact itemised list of personal data processed when you choose to use ConnectFlow and the specific purpose for each item:</p>
      <div class="table-scroll" style="margin:14px 0 18px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Data Category</th>
              <th>Specific Items Collected</th>
              <th>Exact Purpose of Processing</th>
              <th>Retention Period</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Account Identity</strong></td>
              <td>Google Sign-In email or verified phone number, unique <code>@username</code> handle, display name, optional bio &amp; avatar</td>
              <td>Authenticate your account, enable contact lookup if searchable, and prevent duplicate or impersonator accounts</td>
              <td>Until you delete your account</td>
            </tr>
            <tr>
              <td><strong>Public Cryptographic Keys</strong></td>
              <td>Public Identity Key, Signed PreKey, One-Time PreKeys, 60-digit Safety Number fingerprint</td>
              <td>Establish forward-secret end-to-end encrypted sessions across your active devices (private keys never leave your device)</td>
              <td>Rotated automatically; purged on device revocation or account deletion</td>
            </tr>
            <tr>
              <td><strong>Encrypted Relay Payloads</strong></td>
              <td>Ciphertext envelopes for messages, media blobs, and WebRTC signaling metadata</td>
              <td>Deliver encrypted messages and connect real-time calls between authorized participants</td>
              <td>Deleted upon expiry timer, burn action, or account deletion</td>
            </tr>
            <tr>
              <td><strong>Privacy &amp; Safety Preferences</strong></td>
              <td>Last Seen, Online Status, Read Receipt, Ghost Read, Focus Mode, Disappearing Timer, and Blocked User list</td>
              <td>Enforce your chosen privacy controls and block unwanted contacts across sessions</td>
              <td>Until changed by you or account deletion</td>
            </tr>
            <tr>
              <td><strong>Safety &amp; Abuse Reports</strong></td>
              <td>User-submitted report category, target identifier, description, and resolution status</td>
              <td>Protect users against phishing, spam, harassment, impersonation, and unlawful abuse</td>
              <td>Retained only as required for safety integrity and statutory compliance (up to 180 days–1 year)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>2. What ConnectFlow Never Collects or Sells</h4>
      <ul>
        <li><strong>No Plaintext Message Storage on Servers:</strong> Decrypted message history resides locally on your device inside an encrypted local database.</li>
        <li><strong>No Advertising Trackers or Data Brokers:</strong> We do not embed third-party ad SDKs, cross-site behavioral cookies, or marketing pixels.</li>
        <li><strong>No Silent Contact Harvesting:</strong> If you choose to find friends by phone number, lookups are strictly opt-in and respect each user's privacy visibility settings (<code>EVERYONE</code>, <code>CONTACTS</code>, or <code>NOBODY</code>).</li>
        <li><strong>Zero-Internet Offline Mesh:</strong> Offline Nearby Bluetooth &amp; Wi-Fi Direct messages travel peer-to-peer between local devices without passing through cloud servers.</li>
      </ul>

      <h4>3. Optional AI-Assisted Features &amp; On-Device PII Redaction</h4>
      <p>Features such as Voice Note TL;DR summaries, Live Bilingual Call Captions, "Ask My Chats" semantic search, and AI Auto-Secretary are <strong>100% opt-in</strong>. You may disable cloud AI assistance at any time in <strong>Settings → Privacy &amp; AI Consent</strong>. When enabled, ConnectFlow automatically scrubs personal identifiers (phone numbers, email addresses, exact GPS coordinates) on your device before generating summaries, and your private chats are never used to train public AI models.</p>

      <h4>4. Your Statutory Rights Under India's DPDP Act, 2023 &amp; DPDP Rules, 2025</h4>
      <p>As a Data Principal in India, you are guaranteed all five statutory rights:</p>
      <ol>
        <li><strong>Right to Access Information:</strong> Request a clear summary of your personal data processed by ConnectFlow and the processing activities undertaken.</li>
        <li><strong>Right to Correction, Completion &amp; Updating:</strong> Edit your profile, handle, visibility settings, and account records directly in-app at any time, or request correction via our Grievance Officer.</li>
        <li><strong>Right to Erasure &amp; Withdrawal of Consent:</strong> Withdraw consent as easily as you gave it, or permanently delete your ConnectFlow account and associated profile data.</li>
        <li><strong>Right of Grievance Redressal:</strong> File any privacy complaint directly with our Grievance Officer before escalating to the Data Protection Board of India (DPBI).</li>
        <li><strong>Right to Nominate (Section 14):</strong> Nominate another individual to exercise your data protection rights in the event of your death or incapacity by emailing our Privacy Contact with your verified account handle.</li>
      </ol>

      <h4>5. Rights for EU/EEA/UK (GDPR) &amp; California (CCPA/CPRA) Users</h4>
      <ul>
        <li><strong>GDPR Legal Bases (Art. 6):</strong> Processing relies on Contract Performance (delivering messaging/calling you request), Explicit Consent (optional AI, location sharing, discoverability), and Legal Obligation (abuse prevention and statutory compliance). You hold rights of access, rectification, erasure ("Right to be Forgotten"), portability (via encrypted <code>.cfbackup</code> export), restriction, and complaint to your local supervisory authority.</li>
        <li><strong>CCPA / CPRA Disclosures:</strong> ConnectFlow does <strong>not</strong> sell or share personal information for cross-context behavioral advertising. California residents may request disclosure, correction, or deletion without any discrimination in service quality.</li>
      </ul>

      <h4>6. Children's Privacy &amp; Parental Consent</h4>
      <p>ConnectFlow is not directed to children under 13 years of age (or under 18 in India without verifiable parental/lawful guardian consent under Section 9(1) and Rule 10 of India's DPDP Rules). We do not knowingly track, profile, or serve targeted advertising to minors. Parents or guardians who believe a child has created an account without consent may contact <a href="mailto:yash1717bullet@gmail.com" style="color:#059669;font-weight:700;">yash1717bullet@gmail.com</a> for immediate verification and erasure.</p>

      <h4>7. Security Safeguards &amp; Personal Data Breach Intimation (DPDP Rule 6 &amp; Rule 7 / GDPR Art. 33)</h4>
      <p>ConnectFlow implements industry-leading technical and organizational safeguards including hardware-backed encryption, strict access control, integrity logging, and encrypted local backups. In the unlikely event of a personal data breach affecting unencrypted account metadata, ConnectFlow will notify affected users without undue delay with clear mitigation steps and submit the mandatory regulatory report to the Data Protection Board of India (and applicable supervisory authorities) within <strong>72 hours</strong>.</p>
    `
  },

  terms: {
    title: "Terms of Usage (User Agreement)",
    updated: "December 6, 2026",
    standaloneUrl: "./terms-of-usage.html",
    html: `
      <h3>ConnectFlow Terms of Usage</h3>
      <p><strong>Effective Date:</strong> December 6, 2026. Please read these Terms carefully in simple, direct language before creating or using a ConnectFlow account.</p>

      <h4>1. Acceptance of Terms &amp; Eligibility</h4>
      <ul>
        <li>By downloading, installing, or accessing ConnectFlow, you agree to be bound by these Terms of Usage, our Privacy Policy, and our Account Safety &amp; Ban Policy.</li>
        <li>You confirm that you meet the minimum legal age in your jurisdiction (at least 13 globally; parental/guardian consent required under 18 where mandated by applicable law) and are not previously barred from using the platform due to a permanent safety ban.</li>
      </ul>

      <h4>2. Account Identity, Security &amp; Linked Devices</h4>
      <ul>
        <li><strong>Authentic Registration:</strong> You must register using a valid Google account or verified phone number. Registering bulk automated accounts or impersonating another individual or official entity is strictly forbidden.</li>
        <li><strong>Your Security Duties:</strong> Because ConnectFlow uses client-side end-to-end encryption, you are solely responsible for remembering your Vault PIN, safeguarding your Emergency Wipe PIN, protecting your <code>.cfbackup</code> recovery passphrase, and immediately revoking lost companion devices under <strong>Settings → Linked Devices</strong>.</li>
      </ul>

      <h4>3. License Grant &amp; Intellectual Property</h4>
      <ul>
        <li>ConnectFlow grants you a personal, limited, non-exclusive, non-transferable, revocable license to use our mobile and web applications strictly for lawful personal, educational, creator, or professional communication.</li>
        <li>You retain full ownership of the messages, media, voice notes, status updates, and original channel posts you create.</li>
        <li>You may not decompile, reverse-engineer, scrape user directories, bypass rate limits, redistribute modified counterfeit APKs, or interfere with platform availability.</li>
      </ul>

      <h4>4. Groups, Broadcast Channels, VIP Passes &amp; Audio Spaces</h4>
      <ul>
        <li>Group admins and Broadcast Channel owners are responsible for moderating content published in their communities in accordance with our Community Guidelines.</li>
        <li>VIP Access Passes grant access to creator-hosted channels or groups inside ConnectFlow. ConnectFlow is a communication platform and does not guarantee third-party creator promises; fraudulent or deceptive VIP channels are subject to immediate removal and permanent account bans.</li>
      </ul>

      <h4>5. Offline Mesh &amp; Emergency Calling Disclaimer</h4>
      <div class="callout-box callout-warn">
        <strong>Important Safety Notice:</strong> ConnectFlow is not a replacement for traditional cellular emergency calling services (such as 112, 100, 108, or 911). Offline Bluetooth/Wi-Fi Direct Mesh relies on nearby devices and radio range and cannot guarantee delivery during emergencies. Always use your phone's native dialer for life-safety emergencies.
      </div>

      <h4>6. Early-Access Service Availability &amp; Updates</h4>
      <p>ConnectFlow is actively expanding toward official Google Play Store and Apple App Store publication. Features, storage quotas, and version compatibility may evolve over time to enhance speed, security, and scalability. We reserve the right to restrict or terminate access for accounts that violate our safety rules or threaten system stability.</p>

      <h4>7. Limitation of Liability &amp; Governing Law</h4>
      <p>To the maximum extent permitted by applicable law, ConnectFlow is provided on an "as is" and "as available" basis without implied warranties of uninterrupted uptime. These Terms are governed by the laws of India, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023, without limiting mandatory consumer protection rights in your home jurisdiction.</p>
    `
  },

  safety: {
    title: "Account Safety, Caution Notices & Ban Enforcement Policy",
    updated: "December 6, 2026",
    standaloneUrl: "./safety-and-ban-policy.html",
    html: `
      <h3>Account Safety, Caution Notices &amp; Enforcement Matrix</h3>
      <div class="callout-box callout-warn">
        <strong>Clear Fair Warning:</strong> ConnectFlow protects your privacy fiercely—but privacy is never a license to scam, harass, impersonate, or harm other people. Every account is subject to clear, predictable enforcement whenever violations are verified.
      </div>

      <h4>1. How Violations Are Identified (Without Breaking E2EE)</h4>
      <p>ConnectFlow does not scan your private encrypted chats in the background. Account safety is enforced strictly through:</p>
      <ul>
        <li><strong>User-Submitted Safety Reports:</strong> When a recipient reports a message, user, group, or call inside the app, the reported evidence is submitted with user consent to our dedicated Trust &amp; Safety team for review.</li>
        <li><strong>Privacy-Preserving Behavioral Abuse Signals:</strong> Automated safeguards detect high-velocity spam bursts, mass unsolicited chat creation, credential stuffing, and verified phishing domain patterns.</li>
      </ul>

      <h4>2. Exact Violation-to-Consequence Enforcement Schedule</h4>
      <p>Below is the exact breakdown of what happens if a violation is confirmed on your account:</p>
      <div class="table-scroll" style="margin:14px 0 20px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Violation Type</th>
              <th>Concrete Examples</th>
              <th>First Verified Offense</th>
              <th>Repeat / Severe Offense</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Unsolicited Promotion / Mild Disruption</strong></td>
              <td>Dropping unsolicited promo links in public groups, repetitive off-topic flooding</td>
              <td><span class="tier-badge tier-caution">Level 1: Caution Notice</span> + content removal</td>
              <td><span class="tier-badge tier-temp">Level 2: 24h–72h Temp Ban</span></td>
            </tr>
            <tr>
              <td><strong>Bulk Spam &amp; Bot Activity</strong></td>
              <td>Mass-messaging strangers, handle scraping, bypassing group slow-mode</td>
              <td><span class="tier-badge tier-temp">Level 2: 24h–7d Temp Suspension</span></td>
              <td><span class="tier-badge tier-perm">Level 4: Permanent Ban</span></td>
            </tr>
            <tr>
              <td><strong>Harassment, Abuse &amp; Hate Speech</strong></td>
              <td>Targeted bullying, violent threats, hateful slurs, stalking across burner codes</td>
              <td><span class="tier-badge tier-temp">Level 2: 7-Day Suspension</span> or <span class="tier-badge tier-restrict">30-Day Lock</span></td>
              <td><span class="tier-badge tier-perm">Level 4: Permanent Ban</span></td>
            </tr>
            <tr>
              <td><strong>Impersonation &amp; Fake Official Accounts</strong></td>
              <td>Pretending to be a verified creator, bank, government body, or ConnectFlow staff</td>
              <td><span class="tier-badge tier-perm">Level 4: Immediate Permanent Ban</span></td>
              <td>Permanent device/account block</td>
            </tr>
            <tr>
              <td><strong>Financial Fraud, OTP &amp; KYC Phishing</strong></td>
              <td>Fake payment links, UPI/OTP theft attempts, deceptive loan/crypto/job scams, malware APKs</td>
              <td><span class="tier-badge tier-perm">Level 4: Immediate Permanent Ban</span></td>
              <td>Permanent block + statutory reporting where required</td>
            </tr>
            <tr>
              <td><strong>Non-Consensual Intimate Media / Doxxing</strong></td>
              <td>Sharing private photos without consent, leaking Aadhaar/PAN/phone numbers/home addresses</td>
              <td><span class="tier-badge tier-perm">Level 4: Immediate Permanent Ban</span> (actioned within 24h)</td>
              <td>Permanent block + legal cooperation on lawful order</td>
            </tr>
            <tr>
              <td><strong>Child Sexual Exploitation &amp; Abuse (CSAM) / Illegal Acts</strong></td>
              <td>Zero tolerance for any exploitation of minors, terrorism, or severe unlawful activity</td>
              <td><span class="tier-badge tier-perm">Level 4: Immediate Permanent Ban</span></td>
              <td>Immediate mandatory reporting to competent legal authorities</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. Understanding Each Enforcement Level</h4>
      <ul>
        <li><strong>Level 1 — Official Caution Notice:</strong> Your account remains active, offending public content is removed, and a formal Caution Notice is logged. Continuing the behavior escalates automatically.</li>
        <li><strong>Level 2 — Temporary Account Suspension (24 Hours to 7 Days):</strong> You cannot send messages, place calls, create groups/channels, or post statuses until the exact expiry timer ends.</li>
        <li><strong>Level 3 — Extended Feature Restriction (Up to 30 Days):</strong> Applied to serious non-criminal misconduct; restricts public group/channel creation, Audio Space hosting, and searchable directory visibility.</li>
        <li><strong>Level 4 — Permanent Account &amp; Access Ban:</strong> Your account is permanently disabled, your public directory profile is removed, and re-registration to evade a ban is strictly prohibited.</li>
      </ul>

      <h4>4. Fair Review &amp; Ban Appeal Procedure</h4>
      <p>We believe in fair due process. If your account received a Caution Notice, Temporary Suspension, or Permanent Ban that you believe was issued by mistake:</p>
      <ol>
        <li>Email our Trust &amp; Safety Appeals Desk at <a href="mailto:yash1717bullet@gmail.com" style="color:#059669;font-weight:700;">yash1717bullet@gmail.com</a> with the subject line <code>[APPEAL] @your_handle</code>.</li>
        <li>Include your registered email/phone, the approximate date of enforcement, and a concise factual explanation.</li>
        <li>Every appeal is acknowledged within <strong>24 hours</strong> with a tracking reference and reviewed by a human reviewer within <strong>7 to 15 days</strong>.</li>
      </ol>
    `
  },

  guidelines: {
    title: "Community Guidelines (Do's & Don'ts)",
    updated: "December 6, 2026",
    standaloneUrl: "./safety-and-ban-policy.html",
    html: `
      <h3>ConnectFlow Community Guidelines</h3>
      <p>Our goal is simple: keep ConnectFlow calm, respectful, and genuinely useful for daily life, studying, family chats, and creator communities.</p>
      <h4>What We Encourage (Do's)</h4>
      <ul>
        <li><strong>Verify Safety Numbers:</strong> Scan your contact's 60-digit QR Safety Number when discussing highly sensitive topics.</li>
        <li><strong>Respect Boundaries &amp; Focus Modes:</strong> Honor other people's block decisions, slow-mode group rules, and away status notices.</li>
        <li><strong>Use Burner Codes Responsibly:</strong> Share temporary <code>CF-TEMP-XXXX</code> codes for quick, safe exchanges with new acquaintances without risking your real phone number.</li>
        <li><strong>Protect Group Spaces:</strong> Group admins should enable keyword filters, admin-only posting where appropriate, and report repeat spammers promptly.</li>
      </ul>
      <h4>What Is Never Allowed (Don'ts)</h4>
      <ul>
        <li>Never share OTP codes, bank passwords, or unverified APK installers in public groups.</li>
        <li>Never attempt to bypass Protected Mode or photograph watermarked private content to leak without consent.</li>
        <li>Never use Offline Mesh Relay to flood nearby devices with spam packets or deceptive emergency broadcasts.</li>
        <li>Never abuse the reporting system by filing false coordinated mass-reports against innocent users.</li>
      </ul>
    `
  },

  security: {
    title: "Encryption & Cryptographic Security Whitepaper",
    updated: "December 6, 2026",
    standaloneUrl: "./security-whitepaper.html",
    html: `
      <h3>ConnectFlow Cryptographic &amp; Security Architecture</h3>
      <p>This technical overview explains how ConnectFlow safeguards your data in transit, at rest on your phone, and against physical screen-leak attacks.</p>

      <h4>1. Forward-Secret Double Ratchet Protocol (HKDF-SHA256 + ECDH)</h4>
      <ul>
        <li><strong>Hardware Identity Keys:</strong> On first sign-in, your device generates a non-exportable Elliptic Curve (P-256) Identity Keypair anchored inside Android Keystore, alongside a Signed PreKey and batch of One-Time PreKeys.</li>
        <li><strong>Per-Message Key Derivation:</strong> Every individual message advances a symmetric hash chain (<code>chainKey[n+1] = HMAC-SHA256(chainKey[n], 0x01)</code>; <code>messageKey[n] = HMAC-SHA256(chainKey[n], 0x02)</code>) and encrypts payloads using authenticated <strong>AES-256-GCM</strong>.</li>
        <li><strong>Immediate Zeroization &amp; Post-Compromise Healing:</strong> Each single-use message key is wiped from memory immediately after use. Ephemeral ECDH ratchet steps refresh session entropy on every reply turn so past messages remain safe (Forward Secrecy) and future messages recover automatically (Break-In Recovery).</li>
      </ul>

      <h4>2. Group Sender-Key Protocol &amp; Multi-Device Key Wrapping</h4>
      <ul>
        <li>Group chats use an O(1) Sender-Key chain distributed inside pairwise device-encrypted envelopes so large groups remain instant without degrading encryption strength.</li>
        <li>Up to 4 linked companion devices hold independent device keypairs; outgoing messages wrap session keys individually per active device, and revoking a lost phone immediately stops it from decrypting future messages.</li>
      </ul>

      <h4>3. Encrypted Media &amp; Content-Addressed Deduplication</h4>
      <ul>
        <li>Photos (WebP), voice notes, and documents (PDF, DOCX, ZIP, TXT) are encrypted client-side with a fresh random 256-bit AES-GCM file key and SHA-256 integrity digest before leaving your device.</li>
      </ul>

      <h4>4. Physical Anti-Leak &amp; Device Hardening</h4>
      <ul>
        <li><strong>Protected Mode:</strong> Combines Android <code>FLAG_SECURE</code> screenshot/recording prevention with a dynamic diagonal <strong>Forensic Watermark</strong> showing the viewer's handle and timestamp.</li>
        <li><strong>Biometric Vault, Decoy Vault &amp; Emergency Wipe PIN:</strong> Separate high-sensitivity conversations behind hardware biometrics, a plausible Decoy PIN, or an instant local Emergency Wipe PIN.</li>
        <li><strong>Flip-Face-Down Panic Lock:</strong> Uses device accelerometer and proximity sensors to immediately hide your chat screen behind a clean decoy screen when placed face-down.</li>
      </ul>

      <h4>5. Responsible Security Vulnerability Disclosure</h4>
      <p>If you are a security researcher who discovers a cryptographic, client, or server vulnerability, please report it responsibly to <a href="mailto:yash1717bullet@gmail.com" style="color:#059669;font-weight:700;">yash1717bullet@gmail.com</a> (also listed in <code>/.well-known/security.txt</code>). We commit to acknowledging verified security reports within 24 hours.</p>
    `
  },

  compliance: {
    title: "Government & Regulatory Compliance Center",
    updated: "December 6, 2026",
    standaloneUrl: "./privacy-policy.html",
    html: `
      <h3>Government &amp; Statutory Compliance Center</h3>
      <p>ConnectFlow is architected from day one to align with modern Indian and international digital privacy, intermediary safety, and app-store governance frameworks.</p>

      <h4>1. India Digital Personal Data Protection Act, 2023 &amp; DPDP Rules, 2025</h4>
      <ul>
        <li><strong>Standalone Consent Notices (Rule 3):</strong> Plain-language itemised notices before data processing.</li>
        <li><strong>Reasonable Security Safeguards (Rule 6):</strong> Hardware encryption, access controls, tamper-resistant logs, and encrypted backup portability.</li>
        <li><strong>Breach Notification Readiness (Rule 7):</strong> Immediate user intimation and 72-hour Data Protection Board of India reporting workflow.</li>
        <li><strong>Published Privacy Contact &amp; Grievance Redressal (Section 8(9)–(10), Rules 9 &amp; 14):</strong> Prominently published monitored email address, reference ID tracking, documented resolution timelines well within statutory maximums, and Right to Nominate support.</li>
      </ul>

      <h4>2. India Information Technology Act, 2000 &amp; IT (Intermediary Guidelines) Rules, 2021</h4>
      <ul>
        <li><strong>Published User Policies:</strong> Prominently accessible Privacy Policy, Terms of Usage, and User Safety Guidelines.</li>
        <li><strong>Grievance Redressal Timelines:</strong> All user complaints are acknowledged within <strong>24 hours</strong> with a tracking ticket and resolved within <strong>15 days</strong>. Urgent reports involving non-consensual intimate imagery or severe impersonation are prioritized for action within <strong>24 hours</strong>.</li>
        <li><strong>Lawful Order Verification:</strong> ConnectFlow honors valid, lawfully issued court or competent government orders strictly within technical reality—because messages are end-to-end encrypted, ConnectFlow cannot produce plaintext contents it does not possess.</li>
      </ul>

      <h4>3. Google Play Data Safety &amp; Apple App Store Privacy Alignment</h4>
      <ul>
        <li>Full disclosure of every collected data type and optional permission (Camera, Microphone, Contacts, Location/Bluetooth for Nearby P2P, Notifications).</li>
        <li>Dedicated in-app and web-accessible <strong>Account &amp; Data Deletion</strong> workflow (see the Account Deletion tab).</li>
        <li>Strict User-Generated Content (UGC) safeguards: 1-tap user blocking, message/profile reporting, and documented enforcement tiers.</li>
      </ul>
    `
  },

  deletion: {
    title: "Account & Data Deletion Guide",
    updated: "December 6, 2026",
    standaloneUrl: "./account-deletion.html",
    html: `
      <h3>How to Delete Your ConnectFlow Account &amp; Data</h3>
      <div class="callout-box">
        <strong>You Own Your Exit:</strong> You can delete your ConnectFlow account completely at any time—either directly inside the app in under 30 seconds, or by submitting a verified web deletion request.
      </div>

      <h4>Method 1: Instant In-App Deletion (Recommended)</h4>
      <ol>
        <li>Open <strong>ConnectFlow</strong> and go to <strong>Settings → Storage &amp; Data</strong> if you first wish to export an encrypted local <code>.cfbackup</code> archive.</li>
        <li>Go to <strong>Settings → Account &amp; Identity → Delete Account</strong>.</li>
        <li>Confirm your identity via Biometrics / Sign-In verification and tap <strong>Permanently Delete My Account</strong>.</li>
      </ol>

      <h4>Method 2: Web / Email Deletion Request (If You Uninstalled the App)</h4>
      <ol>
        <li>Send an email from your registered email address to <a href="mailto:yash1717bullet@gmail.com" style="color:#059669;font-weight:700;">yash1717bullet@gmail.com</a> with the subject <code>[DELETE ACCOUNT] @your_handle</code>.</li>
        <li>We will verify account ownership, acknowledge your request within 24 hours, and complete full erasure within <strong>7 days</strong>.</li>
      </ol>

      <h4>What Gets Erased vs. Temporarily Retained</h4>
      <ul>
        <li><strong>Deleted Immediately:</strong> Your user profile document, public directory listing, unique <code>@username</code> reservation, active device sessions, scheduled message queue, custom folders, stickers, and starred message index.</li>
        <li><strong>Local Device Data:</strong> Local encrypted Room chat databases and cached media are wiped immediately on in-app deletion or when you uninstall the app.</li>
        <li><strong>Statutory Safety Records Only:</strong> Minimal non-message records of resolved safety reports or active permanent ban identifiers may be retained solely to prevent repeat fraud or comply with applicable law.</li>
      </ul>
    `
  },

  ai_policy: {
    title: "AI Transparency & PII Redaction Policy",
    updated: "December 6, 2026",
    standaloneUrl: "./privacy-policy.html",
    html: `
      <h3>AI Transparency &amp; On-Device Privacy Policy</h3>
      <p>ConnectFlow integrates helpful AI tools designed to save your time without ever turning your personal conversations into training datasets.</p>
      <ul>
        <li><strong>Strictly Opt-In:</strong> Every cloud-assisted AI feature (Voice Note TL;DR, Live Bilingual Call Captions, "Ask My Chats", Deep X-Ray Scam Check, and AI Auto-Secretary) requires your explicit consent toggle inside Settings and can be turned off in one tap.</li>
        <li><strong>Automatic On-Device PII Redaction:</strong> Before any optional text snippet is transmitted for summarization or translation, ConnectFlow's on-device redactor masks email addresses, phone numbers, and exact location coordinates.</li>
        <li><strong>Zero Model Training on Private Chats:</strong> Your personal messages are never sold, archived for ad profiling, or used to train third-party public models.</li>
        <li><strong>Local-First Filtering:</strong> "Ask My Chats" searches your local encrypted SQLite database on-device first so only the minimal relevant excerpt is evaluated.</li>
      </ul>
    `
  },

  roadmap: {
    title: "Google Play Store & Apple App Store Launch Roadmap",
    updated: "December 6, 2026",
    standaloneUrl: "./index.html#download",
    html: `
      <h3>Official Play Store &amp; App Store Launch Notice</h3>
      <div class="callout-box callout-info">
        <strong>Transparent Notice to Every Visitor:</strong> If you search for "ConnectFlow" on Google Play Store or Apple App Store today, you will not find it listed yet. We are releasing ConnectFlow directly for Android first so early supporters can test the full experience while we scale infrastructure. <strong>With your support, feedback, and community backing, ConnectFlow will publish officially on Google Play Store and Apple App Store soon.</strong>
      </div>

      <h4>Our 3-Stage Public Rollout Plan</h4>
      <ol>
        <li><strong>Stage 1 — Direct Signed Android Release (Live Today):</strong> Full Tier-1 &amp; Tier-2 feature set including Double Ratchet E2EE, Offline Mesh, 6-Way WebRTC Calls, Anti-Leak Watermarks, and Glance Home-Screen Widgets.</li>
        <li><strong>Stage 2 — Google Play Store Official Launch (Next):</strong> Completing Play Store closed testing requirements, developer verification, and global CDN media infrastructure scaling with community support.</li>
        <li><strong>Stage 3 — Apple App Store (iOS) &amp; Desktop Companion:</strong> Native iOS client and seamless QR-paired desktop/web companion access.</li>
      </ol>
      <p>Every download, bug report, and share from early supporters brings official Play Store and App Store publication closer. Thank you for being part of the founding community.</p>
    `
  },

  cookies: {
    title: "Local Storage & Zero-Cookie Policy",
    updated: "December 6, 2026",
    standaloneUrl: "./privacy-policy.html",
    html: `
      <h3>Local Storage, Cache &amp; Zero-Cookie Policy</h3>
      <p>Unlike conventional websites that load dozens of invisible tracking cookies, ConnectFlow's official website operates with <strong>zero advertising cookies and zero third-party analytics scripts</strong>.</p>
      <ul>
        <li><strong>Essential Browser Cache (`sw.js`):</strong> Used strictly by our Progressive Web App Service Worker to make this website load instantaneously and work offline.</li>
        <li><strong>Local Preference Storage:</strong> Used only to remember if you dismissed the top App Install Notification bar during your session.</li>
        <li><strong>No Cross-Site Tracking:</strong> We do not set marketing pixels, fingerprinting scripts, or third-party ad cookies.</li>
      </ul>
    `
  },

  contact: {
    title: "Grievance Redressal, Contact & Appeals Desk",
    updated: "December 6, 2026",
    standaloneUrl: "./safety-and-ban-policy.html",
    html: `
      <h3>Grievance Redressal Officer &amp; Official Contact Desk</h3>
      <p>In compliance with Section 8(9)–(10) and Rules 9 &amp; 14 of India's Digital Personal Data Protection Rules, 2025, and Rule 3(2) of India's Information Technology (Intermediary Guidelines) Rules, 2021, our designated Privacy Contact and Grievance Redressal Desk details are published prominently below:</p>

      <div class="callout-box">
        <strong>Designated Privacy &amp; Grievance Contact:</strong> ConnectFlow Trust, Privacy &amp; Grievance Desk<br/>
        <strong>Monitored Official Email:</strong> <a href="mailto:yash1717bullet@gmail.com" style="color:#047857;font-weight:800;">yash1717bullet@gmail.com</a><br/>
        <strong>Official Release Repository:</strong> <a href="https://github.com/Abhi-docha/Connector" target="_blank" rel="noopener noreferrer" style="color:#2563EB;font-weight:700;">github.com/Abhi-docha/Connector</a><br/>
        <strong>Jurisdiction:</strong> India (Global Users Supported)
      </div>

      <h4>Guaranteed Response Timelines</h4>
      <ul>
        <li><strong>Complaint Acknowledgment:</strong> Within <strong>24 hours</strong> of receipt, accompanied by a unique tracking reference.</li>
        <li><strong>Urgent Safety / Impersonation / Non-Consensual Media Takedown:</strong> Actioned within <strong>24 hours</strong>.</li>
        <li><strong>General Privacy Rights, Data Access, Deletion &amp; Ban Appeals:</strong> Resolved within <strong>7 to 15 days</strong> (strictly well within the DPDP statutory ceiling).</li>
        <li><strong>Escalation Right:</strong> If you remain dissatisfied after exhausting ConnectFlow's grievance mechanism, Indian Data Principals have the statutory right to file a complaint with the <strong>Data Protection Board of India (DPBI)</strong>, and EU/UK residents may contact their local Data Protection Authority.</li>
      </ul>
    `
  }
};
