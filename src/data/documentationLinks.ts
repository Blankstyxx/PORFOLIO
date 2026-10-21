export const documentationLinks: Record<string, string> = {
  "Kali Linux": "https://www.kali.org/docs/",
  Kali: "https://www.kali.org/docs/",
  Nmap: "https://nmap.org/book/man.html",
  Wireshark: "https://www.wireshark.org/docs/wsug_html_chunked/",
  "Burp Suite": "https://portswigger.net/burp/documentation",
  Metasploit: "https://docs.metasploit.com/",
  "TCP/IP":
    "https://www.cloudflare.com/learning/network-layer/what-is-the-tcp-ip-model/",
  DNS: "https://developer.mozilla.org/en-US/docs/Glossary/DNS",
  "HTTP/HTTPS": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
  "Network setup":
    "https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html",
  Troubleshooting: "https://www.cisco.com/c/en/us/support/docs.html",
  HTML: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  CSS: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  JavaScript: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  TypeScript: "https://www.typescriptlang.org/docs/",
  React: "https://react.dev/learn",
  "Node.js": "https://nodejs.org/docs/latest/api/",
  Python: "https://docs.python.org/3/",
  Databases: "https://www.postgresql.org/docs/current/tutorial.html",
  Git: "https://git-scm.com/doc",
  GitHub: "https://docs.github.com/",
  "Technical writing": "https://developers.google.com/style",
  "Security reporting":
    "https://owasp.org/www-community/How_to_Write_Verification_Steps",
  TryHackMe: "https://tryhackme.com/resources",
  "Next.js": "https://nextjs.org/docs",
  Tailwind: "https://tailwindcss.com/docs",
  FastAPI: "https://fastapi.tiangolo.com/",
  PostgreSQL: "https://www.postgresql.org/docs/current/",
  Redis: "https://redis.io/docs/latest/",
  Docker: "https://docs.docker.com/",
  Linux: "https://docs.kernel.org/",
  MySQL: "https://dev.mysql.com/doc/",
  MongoDB: "https://www.mongodb.com/docs/manual/",
  Express: "https://expressjs.com/en/starter/installing.html",
  Batch: "https://en.wikibooks.org/wiki/Windows_Batch_Scripting",
  Security:"https://www.ibm.com/think/topics/cybersecurity",
  Powershell:"https://en.wikibooks.org/wiki/Windows_Powershell_Scripting"
};

export const getDocumentationLink = (topic: string): string =>
  documentationLinks[topic] ?? "https://developer.mozilla.org/en-US/docs/Web";
