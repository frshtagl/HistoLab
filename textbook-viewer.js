// Source-page mapping verified from the supplied chapter extracts. Values are
// physical PDF page positions (1-based), not printed textbook page numbers.
// No chapter bytes, ISBN scans, images or private Library references are shipped.
export const figurePdfPages=Object.freeze({
 m2018:18,m2019a:19,m2019b:19,m2019ce:19,m2020a:20,m2020b:20,m2021:21,m2022:22,m2023:22,
 r2113:16,r2114:17,r2115:17,r2116:18,r2117:20,r2118:21,rf2141a:22,rf2141b:22,r2119:24,r83p:44,r83t:44,
 d196:3,d197:3,d198:5,d199:7
});
export const extractInfo=Object.freeze({
 mescher:{pages:26,firstPrinted:413,title:'Junqueira 16e · chapter 20 extract'},
 ross:{pages:48,firstPrinted:742,title:'Ross & Pawlina 7e · chapter 21 extract'},
 dif:{pages:12,firstPrinted:463,title:'diFiore 12e · thyroid chapter extract'}
});
export function originalFigurePage(figureId){
 return Object.hasOwn(figurePdfPages,figureId)?figurePdfPages[figureId]:null;
}
export function validPdfPage(value){
 const n=Number(value);return Number.isSafeInteger(n)&&n>=1&&n<=5000?n:null;
}
export function blobPdfPage(blobUrl,page){
 if(typeof blobUrl!=='string'||!blobUrl.startsWith('blob:')||blobUrl.includes('#')||!validPdfPage(page))throw Error('Invalid local PDF view');
 return blobUrl+'#page='+Number(page);
}
export async function validLocalPdf(file,limit=160*1024*1024){
 if(!file||!Number.isFinite(file.size)||file.size<5||file.size>limit||typeof file.slice!=='function')return false;
 try{
  const data=new Uint8Array(await file.slice(0,1024).arrayBuffer());
  const header=new TextDecoder('latin1').decode(data);
  return header.indexOf('%PDF-')>=0;
 }catch{return false}
}
