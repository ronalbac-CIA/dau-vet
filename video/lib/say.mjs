// Phiên âm thuật ngữ tiếng Anh cho giọng đọc tiếng Việt. Phụ đề vẫn giữ chữ gốc. Cụm dài xét trước.
const D = {
  // chữ viết tắt
  RTO: "R T O", RPO: "R P O", MTD: "M T D", MTBF: "M T B F", MTTR: "M T T R", SDO: "S D O", BIA: "B I A", BCP: "B C P", DRP: "D R P", IT: "ai ti", "IS": "ai ét",
  SLA: "ét eo ây", OLA: "ô eo ây", EDI: "i đi ai", API: "ây pi ai", MFT: "em ép ti", RPA: "a pi ây", EUC: "i du xi", CASB: "cát bi", RAID: "rết", UPS: "diu pi ét", CMDB: "xi em đi bi", CAB: "cáp", NTP: "en ti pi",
  SIEM: "xim", WORM: "uôm", DBA: "đi bi ây", ACID: "ây xít", VPN: "vi pi en", LAN: "lan", WAN: "oan", OSI: "ô ét ai", IP: "ai pi", MAC: "mác", USB: "diu ét bi", RFID: "a ép ai đi", "3-2-1": "ba hai một", AI: "ây ai", ERP: "i a pi", CEO: "xi i ô", CIO: "xi ai ô", CFO: "xi ép ô",
  KPI: "cây pi ai", KRI: "cây a rai", KGI: "cây gi ai", CSF: "xi ét ép", COBIT: "cô bít", ITIL: "ai tiu", ISO: "i sô", NIST: "nít", CMMI: "xi em em ai", ISACA: "i xa ca", CISA: "xi xa", ITAF: "ai táp", PMO: "pi em ô", NPV: "en pi vi", ROI: "a rô ai", IRR: "ai a a", TCO: "ti xi ô", SDLC: "ét đi eo xi", UAT: "diu ây ti", QA: "kiu ây", QC: "kiu xi", SoD: "ét ô đi", ITGC: "ai ti gi xi", CAAT: "cát", IDS: "ai đi ét", IPS: "ai pi ét", DLP: "đi eo pi", MFA: "em ép ây", SSO: "ét ét ô", PKI: "pi cây ai", CA: "xi ây", TLS: "ti eo ét", AES: "ây i ét", RSA: "a ét ây", SQL: "ét kiu eo", XSS: "ích ét ét", DDoS: "đi đốt", DoS: "đốt", IoT: "ai ô ti", BYOD: "bi oai ô đi", MDM: "em đi em", SOC: "xốc", FAR: "ép ây a", FRR: "ép a a", EER: "i i a", CER: "xi i a", RACI: "ray xi", SaaS: "xát", PaaS: "pát", IaaS: "ai át", GDPR: "gi đi pi a", DMZ: "đi em giét", IAM: "ai em", PERT: "pớt", CPM: "xi pi em", WBS: "đắp liu bi ét", EVA: "i vi ây", RFP: "a ép pi", RFI: "a ép ai", ESG: "i ét gi", HTTPS: "hát tê tê pê ét", WPA3: "đắp liu pi ây ba", WEP: "oép", VLAN: "vi lan", DNS: "đi en ét", PIN: "pin", OTP: "ô ti pi", NDA: "en đi ây",
  // cụm từ
  "single point of failure": "xinh gồ poi ọp phây liơ", "shadow IT": "sa đâu ai ti", "end-user computing": "en diu dờ com piu ting", "low-code": "lâu cốt", "known error": "nâu e rờ", "help desk": "heo đét", "cold site": "côn sai", "hot site": "hót sai", "warm site": "guom sai", "mirrored site": "mia rờ sai",
  "active-active": "ách tiv ách tiv", "active-passive": "ách tiv pát xiv", "load balancing": "lốt ba lan xing", "problem management": "quản lý vấn đề", "incident management": "quản lý sự cố", "root cause": "rút cót", "referential integrity": "re phơ ren sồ in te gri ti", "entity integrity": "en ti ti in te gri ti", "full interruption": "phun in tơ rắp sần", "functional acknowledgment": "phăng sần nồ ách nâu lịt mừn", "change management": "quản lý thay đổi",
  video: "vi đeo", redundant: "ri đăn đần", first: "phớt", most: "mốt", important: "im pót tần",
  "full mesh": "phun mét", "before-image": "bi pho i mịt", "after-image": "áp tơ i mịt", "least privilege": "lít pri vi lịt", "need to know": "nít tu nâu",
  // từ đơn
  backup: "bách ắp", server: "sơ vơ", switch: "suýt", router: "rao tơ", hub: "hắp", gateway: "gết uây", repeater: "ri pít tơ", email: "i meo", cloud: "clao", online: "on lai", offline: "ốp lai", laptop: "láp tóp", file: "phai", log: "lóc", bot: "bót", robot: "rô bốt", script: "sờ cờ ríp", mesh: "mét", star: "sờ ta", failover: "phây ô vơ", failback: "phây bách", cluster: "cờ lát tơ", clustering: "cờ lát tơ ring", ransomware: "ren sầm que", immutable: "im miu tơ bồ",
  incident: "in xi đừn", problem: "póp bờ lầm", workaround: "guốc ơ rao", patch: "pát", emergency: "i mơ giần xi", commit: "com mít", rollback: "râu bách", atomicity: "át tô mi xi ti", consistency: "con xít tần xi", isolation: "ai sô lây sần", durability: "điu rơ bi li ti", normalization: "no mồ lai giây sần", view: "viu", full: "phun", incremental: "in cờ ri men tồ", differential: "đi phơ ren sồ", tabletop: "tây bồ tóp", simulation: "xi miu lây sần", parallel: "pa ra leo", web: "goép", website: "goép sai", password: "pát guốt", firewall: "phai guôn", hacker: "hắc cơ", internet: "in tơ nét", excel: "ếch xeo", audit: "ô đít", test: "tét", sprint: "sờ prin", agile: "a giai", scrum: "sờ cờ răm", waterfall: "goát tơ phôn", token: "thâu kần", hash: "hát", phishing: "phít sing", malware: "mao que", virus: "vai rút", domain: "đâu mên", app: "áp", user: "diu dờ", admin: "át min", data: "đây ta", checksum: "chéc săm", mirrored: "mia rờ",
};
const keys = Object.keys(D).sort((a, b) => b.length - a.length);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const L = "\\p{L}\\p{N}";
const upper = (k) => /^[A-Z0-9][A-Za-z0-9-]*$/.test(k) && /[A-Z].*[A-Z]/.test(k); // viết tắt phải khớp đúng hoa thường
const rules = keys.map((k) => [new RegExp(`(?<![${L}])${esc(k)}(?![${L}])`, upper(k) ? "gu" : "giu"), D[k]]);
export function say(s) {
  const slot = []; // thay bằng ô giữ chỗ để kết quả không bị thay lần hai
  for (const [re, v] of rules) s = s.replace(re, () => `\u0001${slot.push(v) - 1}\u0002`);
  return s.replace(/\u0001(\d+)\u0002/g, (_, i) => slot[i]).replace(/[“”"]/g, "");
}
// Từ không giống âm tiết tiếng Việt và chưa có phiên âm: cần bổ sung bảng trên.
const VN = /^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)?[aăâeêioôơuưy]{1,3}(ch|ng|nh|c|m|n|p|t)?$/;
export function unknown(s) {
  for (const [re] of rules) s = s.replace(re, " ");
  return (s.match(/[\p{L}]+/gu) || []).filter((w) => !VN.test(w.toLowerCase().normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC")));
}
