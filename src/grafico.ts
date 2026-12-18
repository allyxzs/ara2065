import {DIMS,demo,NAME} from "./core.ts";
export function grafico():string{const r=demo(); let rows="",y=70;
 for(const d of DIMS){const eff=d.risk?5-d.demo:d.demo; rows+=`<text x="30" y="${y+16}" fill="#eef2ff" font-size="15">${d.label}</text><rect x="330" y="${y}" width="450" height="22" rx="11" fill="#1e293b"/><rect x="330" y="${y}" width="${eff*90}" height="22" rx="11" fill="#34d399"/><text x="795" y="${y+16}" fill="#eef2ff" font-size="15">${d.demo}/5</text>\n`; y+=42;}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 360" font-family="system-ui,sans-serif"><rect width="860" height="360" rx="24" fill="#070b14"/><text x="30" y="42" fill="#34d399" font-size="24" font-weight="bold">${NAME} — demo index ${r.score.toFixed(1)}</text>\n${rows}</svg>\n`;}
