/* EKG · versión 1.6 (parte 2): lectura a fondo de cada tema de Aprender.
   Texto de redacción propia con bibliografía médica citada (verificada en PubMed), términos que iluminan el dibujo y regreso a la lectura.
   Marcado del texto: {término>acción} abre o ilumina algo · ^CLAVE cita una referencia · **negritas** · líneas con «- » son listas.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const LIBRO=(()=>{
const REF={
 CHA:["Nunes MCP, et al. Chagas Cardiomyopathy: An Update of Current Clinical Knowledge and Management: A Scientific Statement From the American Heart Association. Circulation. 2018;138:e169-e209.","10.1161/CIR.0000000000000599"],
 VAL:["Praz F, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. European Heart Journal. 2025;46:4635-4736.","10.1093/eurheartj/ehaf194"],
 EMB:["De Backer J, et al. 2025 ESC Guidelines for the management of cardiovascular disease and pregnancy. European Heart Journal. 2025;46:4462-4568.","10.1093/eurheartj/ehaf193"],
 PACES:["Shah MJ, et al. 2021 PACES expert consensus statement on the indications and management of cardiovascular implantable electronic devices in pediatric patients. Cardiology in the Young. 2021;31:1738-1769.","10.1017/S1047951121003413"],
 ATA:["Orloff LA, et al. American Thyroid Association Statement on Postoperative Hypoparathyroidism: Diagnosis, Prevention, and Management in Adults. Thyroid. 2018;28:830-841.","10.1089/thy.2017.0309"],
 HCA:["Turner J, et al. Society for Endocrinology Emergency Guidance: Emergency management of acute hypocalcaemia in adult patients. Endocrine Connections. 2016;5:G7-G8.","10.1530/EC-16-0056"],
 AVR:["Harhash AA, et al. aVR ST Segment Elevation: Acute STEMI or Not? Incidence of an Acute Coronary Occlusion. The American Journal of Medicine. 2019;132:622-630.","10.1016/j.amjmed.2018.12.021"],
 BCC:["Saxena A, et al. Prevention and treatment in utero of autoimmune-associated congenital heart block. Cardiology in Review. 2014;22:263-267.","10.1097/CRD.0000000000000026"],
 MAT:["Schwartz M, et al. Recognition and treatment of multifocal atrial tachycardia: a critical review. The Journal of Emergency Medicine. 1994;12:353-360.","10.1016/0736-4679(94)90278-x"],
 RIVA:["Cueva-Parra Á, et al. Ritmo idioventricular acelerado antes de la reperfusión, ¿qué significa? Reporte de un caso. Archivos Peruanos de Cardiología y Cirugía Cardiovascular. 2021;2(1).","10.47487/apcyccv.v2i1.92"],
 GOL:["Goldberger AL, Goldberger ZD, Shvilkin A. Goldberger’s Clinical Electrocardiography: A Simplified Approach. 10.ª edición. Elsevier; 2023.",""],
 UDMI:["Mills NL, et al. Fifth Universal Definition of Myocardial Infarction (2026). European Heart Journal. 2026;47:5911-5958.","10.1093/eurheartj/ehag101"],
 KLI:["Kligfield P, et al. Recommendations for the standardization and interpretation of the electrocardiogram: part I: The electrocardiogram and its technology. Circulation. 2007;115:1306-1324.","10.1161/CIRCULATIONAHA.106.180200"],
 SUR:["Surawicz B, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part III: intraventricular conduction disturbances. Circulation. 2009;119:e235-e240.","10.1161/CIRCULATIONAHA.108.191095"],
 RAU:["Rautaharju PM, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part IV: the ST segment, T and U waves, and the QT interval. Circulation. 2009;119:e241-e250.","10.1161/CIRCULATIONAHA.108.191096"],
 HAN:["Hancock EW, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part V: electrocardiogram changes associated with cardiac chamber hypertrophy. Circulation. 2009;119:e251-e261.","10.1161/CIRCULATIONAHA.108.191097"],
 WAG:["Wagner GS, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part VI: acute ischemia/infarction. Circulation. 2009;119:e262-e270.","10.1161/CIRCULATIONAHA.108.191098"],
 SCAA:["Rao SV, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151:e771-e862.","10.1161/CIR.0000000000001309"],
 SCAE:["Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. European Heart Journal. 2023;44:3720-3826.","10.1093/eurheartj/ehad191"],
 FAA:["Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. Circulation. 2024;149:e1-e156.","10.1161/CIR.0000000000001193"],
 FAE:["Van Gelder IC, et al. 2024 ESC Guidelines for the management of atrial fibrillation. European Heart Journal. 2024;45:3314-3414.","10.1093/eurheartj/ehae176"],
 TSV:["Brugada J, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. European Heart Journal. 2020;41:655-720.","10.1093/eurheartj/ehz467"],
 TSVA:["Page RL, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133:e506-e574.","10.1161/CIR.0000000000000311"],
 BRADI:["Kusumoto FM, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140:e382-e482.","10.1161/CIR.0000000000000628"],
 TV:["Zeppenfeld K, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. European Heart Journal. 2022;43:3997-4126.","10.1093/eurheartj/ehac262"],
 MP:["Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. European Heart Journal. 2021;42:3427-3520.","10.1093/eurheartj/ehab364"],
 FIS:["Chung MK, et al. 2023 HRS/APHRS/LAHRS guideline on cardiac physiologic pacing for the avoidance and mitigation of heart failure. Heart Rhythm. 2023;20:e17-e91.","10.1016/j.hrthm.2023.03.1538"],
 PERI:["Schulz-Menger J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. European Heart Journal. 2025;46:3952-4041.","10.1093/eurheartj/ehaf192"],
 TEPA:["Creager MA, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults. Circulation. 2026;153:e977-e1051.","10.1161/CIR.0000000000001415"],
 TEPE:["Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. European Heart Journal. 2020;41:543-603.","10.1093/eurheartj/ehz405"],
 BRUG:["Brugada P, et al. A new approach to the differential diagnosis of a regular tachycardia with a wide QRS complex. Circulation. 1991;83:1649-1659.","10.1161/01.cir.83.5.1649"],
 VER:["Vereckei A, et al. New algorithm using only lead aVR for differential diagnosis of wide QRS complex tachycardia. Heart Rhythm. 2008;5:89-98.","10.1016/j.hrthm.2007.09.020"],
 BASEL:["Moccetti F, et al. Simplified Integrated Clinical and Electrocardiographic Algorithm for Differentiation of Wide QRS Complex Tachycardia: The Basel Algorithm. JACC: Clinical Electrophysiology. 2022;8:831-839.","10.1016/j.jacep.2022.03.017"],
 SGA:["Sgarbossa EB, et al. Electrocardiographic diagnosis of evolving acute myocardial infarction in the presence of left bundle-branch block. New England Journal of Medicine. 1996;334:481-487.","10.1056/NEJM199602223340801"],
 SMI:["Smith SW, et al. Diagnosis of ST-elevation myocardial infarction in the presence of left bundle branch block with the ST-elevation to S-wave ratio in a modified Sgarbossa rule. Annals of Emergency Medicine. 2012;60:766-776.","10.1016/j.annemergmed.2012.07.119"],
 MEY:["Meyers HP, et al. Validation of the modified Sgarbossa criteria for acute coronary occlusion in the setting of left bundle branch block: A retrospective case-control study. American Heart Journal. 2015;170:1255-1264.","10.1016/j.ahj.2015.09.005"],
 WIN:["de Winter RJ, et al. A new ECG sign of proximal LAD occlusion. New England Journal of Medicine. 2008;359:2071-2073.","10.1056/NEJMc0804737"],
 WEL:["de Zwaan C, et al. Characteristic electrocardiographic pattern indicating a critical stenosis high in left anterior descending coronary artery. American Heart Journal. 1982;103:730-736.","10.1016/0002-8703(82)90480-x"],
 ASL:["Aslanger E, et al. A new electrocardiographic pattern indicating inferior myocardial infarction. Journal of Electrocardiology. 2020;61:41-46.","10.1016/j.jelectrocard.2020.04.008"],
 PEG:["Peguero JG, et al. Electrocardiographic Criteria for the Diagnosis of Left Ventricular Hypertrophy. Journal of the American College of Cardiology. 2017;69:1694-1703.","10.1016/j.jacc.2017.01.037"],
 RIJ:["Rijnbeek PR, et al. New normal limits for the paediatric electrocardiogram. European Heart Journal. 2001;22:702-711.","10.1053/euhj.2000.2399"],
 DIC:["Dickinson DF. The normal ECG in childhood and adolescence. Heart. 2005;91:1626-1630.","10.1136/hrt.2004.057307"],
 DRZ:["Drezner JA, et al. International criteria for electrocardiographic interpretation in athletes: Consensus statement. British Journal of Sports Medicine. 2017;51:704-731.","10.1136/bjsports-2016-097331"],
 ATL:["Finocchiaro G, et al. Abnormal electrocardiogram findings in athletes. European Heart Journal. 2026;47:152-169.","10.1093/eurheartj/ehaf646"],
 MAC:["Macfarlane PW, et al. The Early Repolarization Pattern: A Consensus Paper. Journal of the American College of Cardiology. 2015;66:470-477.","10.1016/j.jacc.2015.05.033"],
 REV:["Appelboam A, et al. Postural modification to the standard Valsalva manoeuvre for emergency treatment of supraventricular tachycardias (REVERT): a randomised controlled trial. The Lancet. 2015;386:1747-1753.","10.1016/S0140-6736(15)61485-4"],
 PROC:["Ortiz M, et al. Randomized comparison of intravenous procainamide vs. intravenous amiodarone for the acute treatment of tolerated wide QRS tachycardia: the PROCAMIO study. European Heart Journal. 2017;38:1329-1335.","10.1093/eurheartj/ehw230"],
 BAT:["Batchvarov VN, et al. Incorrect electrode cable connection during electrocardiographic recording. Europace. 2007;9:1081-1090.","10.1093/europace/eum198"],
 ART:["Pérez-Riera AR, et al. Main artifacts in electrocardiography. Annals of Noninvasive Electrocardiology. 2018;23:e12494.","10.1111/anec.12494"],
 DREW:["Drew BJ, et al. Prevention of torsade de pointes in hospital settings. Circulation. 2010;121:1047-1060.","10.1161/CIRCULATIONAHA.109.192704"],
 DUR:["Durfey N, et al. Severe Hyperkalemia: Can the Electrocardiogram Risk Stratify for Short-term Adverse Events? Western Journal of Emergency Medicine. 2017;18:963-971.","10.5811/westjem.2017.6.33033"],
 HK:["Rech MA, et al. Diagnosis and management of acute hyperkalaemia. BMJ. 2026;394:e100287.","10.1136/bmj-2026-100287"],
 ALS:["Wigginton JG, et al. Part 9: Adult Advanced Life Support: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152:S538-S577.","10.1161/CIR.0000000000001376"],
 ESP:["Cao D, et al. Part 10: Adult and Pediatric Special Circumstances of Resuscitation: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152:S578-S672.","10.1161/CIR.0000000000001380"],
 PALS:["Lasa JJ, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152:S479-S537.","10.1161/CIR.0000000000001368"],
 MASON:["Mason JW, et al. Electrocardiographic reference ranges derived from 79,743 ambulatory subjects. Journal of Electrocardiology. 2007;40:228-234.","10.1016/j.jelectrocard.2006.09.003"],
 BAY:["Bayés de Luna A, et al. Interatrial blocks. A separate entity from left atrial enlargement: a consensus report. Journal of Electrocardiology. 2012;45:445-451.","10.1016/j.jelectrocard.2012.06.029"],
 CSP:["Glikson M, et al. European Society of Cardiology (ESC) clinical consensus statement on indications for conduction system pacing. Europace. 2025;27.","10.1093/europace/euaf050"],
 WCT:["Abedin Z. Differential diagnosis of wide QRS tachycardia: A review. Journal of Arrhythmia. 2021;37:1162-1172.","10.1002/joa3.12599"],
 SEP:["Prescott HC, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Medicine. 2026;52:863-936.","10.1007/s00134-026-08361-1"],
 ANA:["Golden DBK, et al. Anaphylaxis: A 2023 practice parameter update. Annals of Allergy, Asthma & Immunology. 2024;132:124-176.","10.1016/j.anai.2023.09.015"],
 ICC:["Køber L, et al. 2026 ESC Guidelines for the management of heart failure. European Heart Journal. 2026;47:5346-5457.","10.1093/eurheartj/ehag100"],
 NTX:["Ahmad SJS, et al. Meta-analysis of the optimal needle length and decompression site for tension pneumothorax and consensus recommendations on current ATLS and ETC guidelines. World Journal of Emergency Surgery. 2025;20:39.","10.1186/s13017-025-00613-7"],
 HTE:["Paal P, et al. Accidental Hypothermia: 2021 Update. International Journal of Environmental Research and Public Health. 2022;19:501.","10.3390/ijerph19010501"],
 HEM:["Rossaint R, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Critical Care. 2023;27:80.","10.1186/s13054-023-04327-7"],
 HKA:["Lloyd C, et al. Hypokalemic Cardiac Arrest: Narrative Review of Case Reports and Current State of Science. Journal of Emergency Nursing. 2022;48:310-316.","10.1016/j.jen.2021.12.008"],
 AHO:["Dezfulian C, et al. 2024 American Heart Association and American Academy of Pediatrics Focused Update on Special Circumstances: Resuscitation Following Drowning. Circulation. 2024;150:e501-e516.","10.1161/CIR.0000000000001274"],
 DES:["Florez ID, et al. Balanced crystalloid solutions versus 0.9% saline for treating acute diarrhoea and severe dehydration in children. Cochrane Database of Systematic Reviews. 2023;5:CD013640.","10.1002/14651858.CD013640.pub2"],
 AUR:["Anderson RH, Cook AC. The structure and components of the atrial chambers. Europace. 2007;9(supl. 6):vi3-vi9.","10.1093/europace/eum200"],
 CCS:["Bhattacharyya S, Munshi NV. Development of the Cardiac Conduction System. Cold Spring Harbor Perspectives in Biology. 2020;12:a037408.","10.1101/cshperspect.a037408"],
 STE:["Stephenson RS, et al. High resolution 3-Dimensional imaging of the human cardiac conduction system from microanatomy to mathematical modeling. Scientific Reports. 2017;7:7188.","10.1038/s41598-017-07694-8"],
 HEMI:["Elizari MV, et al. Hemiblocks revisited. Circulation. 2007;115:1154-1163.","10.1161/CIRCULATIONAHA.106.637389"],
 MEEK:["Meek S, Morris F. Introduction. II: Basic terminology. BMJ. 2002;324:470-473.","10.1136/bmj.324.7335.470"],
 ANAT:["O’Rahilly R, et al. Basic Human Anatomy. Edición en línea. Dartmouth Medical School; 2008. Capítulo 23: The pericardium and heart.","https://humananatomy.host.dartmouth.edu/BHA/public_html/part_4/chapter_23.html"],
 CAVA:["Oliveira JD, Martins I. Congenital systemic venous return anomalies to the right atrium review. Insights into Imaging. 2019;10:115.","10.1186/s13244-019-0802-y"],
 OREJ:["Singhi AK, et al. Juxtaposed atrial appendages: A curiosity with some clinical relevance. Annals of Pediatric Cardiology. 2016;9:186-189.","10.4103/0974-2069.173546"],
 TROM:["Cresti A, et al. Prevalence of extra-appendage thrombosis in non-valvular atrial fibrillation and atrial flutter in patients undergoing cardioversion: a large transoesophageal echo study. EuroIntervention. 2019;15:e225-e230.","10.4244/EIJ-D-19-00128"],
 VDE:["Ho SY, Nihoyannopoulos P. Anatomy, echocardiography, and normal right ventricular dimensions. Heart. 2006;92(supl. 1):i2-i13.","10.1136/hrt.2005.077875"],
 DOM:["Aricatt DP, et al. A study of coronary dominance and its clinical significance. Folia Morphologica. 2023;82:102-107.","10.5603/FM.a2022.0005"],
 BIR:["Birnbaum Y, et al. ECG diagnosis and classification of acute coronary syndromes. Annals of Noninvasive Electrocardiology. 2014;19:4-14.","10.1111/anec.12130"],
 DESC:["Fakoya AO (ed.). Anatomy, Thorax, Heart Left Anterior Descending (LAD) Artery. StatPearls. StatPearls Publishing; 2026.","https://www.statpearls.com/point-of-care/24148"],
 NIK:["Nikus K, et al. Conduction Disorders in the Setting of Acute STEMI. Current Cardiology Reviews. 2021;17:41-49.","10.2174/1573403X16666200702121937"],
 MHRA:["Medicines and Healthcare products Regulatory Agency (agencia reguladora de medicamentos del Reino Unido). Calcium chloride, calcium gluconate: potential risk of underdosing with calcium gluconate in severe hyperkalaemia. Drug Safety Update. 2023;16(11):1.","https://www.gov.uk/drug-safety-update/calcium-chloride-calcium-gluconate-potential-risk-of-underdosing-with-calcium-gluconate-in-severe-hyperkalaemia"],
 UKKA:["Alfonzo A, et al. Clinical Practice Guideline: Treatment of Acute Hyperkalaemia in Adults. UK Kidney Association (Asociación Renal del Reino Unido); 2023, actualizada en julio de 2026.","https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf"],
 POS:["Postema PG, Wilde AAM. The measurement of the QT interval. Current Cardiology Reviews. 2014;10:287-294.","10.2174/1573403X10666140514103612"],
 GIN:["Ginzton LE, Laks MM. The differential diagnosis of acute pericarditis from the normal variant: new electrocardiographic criteria. Circulation. 1982;65:1004-1009.","10.1161/01.cir.65.5.1004"],
 OSB:["Omar HR. The Osborn wave: what have we learned? Herz. 2016;41:48-56.","10.1007/s00059-015-4338-8"],
 OND:["Singh K, et al. Ondansetron-induced QT prolongation among various age groups: a systematic review and meta-analysis. The Egyptian Heart Journal. 2023;75:56.","10.1186/s43044-023-00385-y"],
 KUK:["Kukla P, et al. Severe hypocalcemia mimicking ST-segment elevation acute myocardial infarction. Annals of Noninvasive Electrocardiology. 2017;22(2).","10.1111/anec.12401"],
 RIVH:["Riera AR, et al. Accelerated idioventricular rhythm: history and chronology of the main discoveries. Indian Pacing and Electrophysiology Journal. 2010;10:40-48.","https://pubmed.ncbi.nlm.nih.gov/20084194/"],
 JWS:["Antzelevitch C, et al. J-Wave syndromes expert consensus conference report: Emerging concepts and gaps in knowledge. Heart Rhythm. 2016;13:e295-e324.","10.1016/j.hrthm.2016.05.024"],
 POT:["Finkenstedt A, et al. Acute disorders of potassium homeostasis : Diagnosis and emergency treatment. Medizinische Klinik, Intensivmedizin und Notfallmedizin. 2026;121:153-165.","10.1007/s00063-025-01331-3"]
};
const CAP={};                                   // capítulos: id → {t, s:[[título, resumen, texto]]}
const add=o=>Object.assign(CAP,o);
const K='ekg_libro';
const leido=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
const marca=(id,i)=>{const o=leido(),a=o[id]||[];if(!a.includes(i)){a.push(i);o[id]=a;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}return true}return false};
const refHTML=k=>{const r=REF[k];return r?`${r[0]}${r[1]?` <a href="${/^https:/.test(r[1])?'':'https://doi.org/'}${r[1]}" target="_blank" rel="noopener">Abrir</a>`:''}`:''};

/* ---------- Texto → HTML ---------- */
function texto(s,refs){
 const cita=k=>{if(!REF[k])return'';let n=refs.indexOf(k);if(n<0){refs.push(k);n=refs.length-1}return`<button class="lb-ct" data-ref="${k}" aria-label="Ver la referencia ${n+1}">${n+1}</button>`};
 const inl=x=>x.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\{([^{}>]+)>([^{}]+)\}/g,(m,t,a)=>`<span role="button" tabindex="0" class="lb-tm${/^(ir|r):/.test(a)?' va':''}" data-ac="${a.replace(/"/g,'&quot;')}">${t}</span>`).replace(/((?:\^[A-Z]+)+)/g,m=>`<sup>${m.slice(1).split('^').map(cita).join('')}</sup>`);
 return s.trim().split(/\n\s*\n/).map(b=>{const l=b.split('\n').map(x=>x.trim()).filter(Boolean);
  const out=[];let ul=[];const cierra=()=>{if(ul.length){out.push(`<ul class="clean">${ul.map(x=>`<li>${inl(x)}</li>`).join('')}</ul>`);ul=[]}};let p=[];const cp=()=>{if(p.length){out.push(`<p>${inl(p.join(' '))}</p>`);p=[]}};
  l.forEach(x=>{if(x.startsWith('- ')){cp();ul.push(x.slice(2))}else if(x.startsWith('! ')){cp();cierra();out.push(`<div class="lb-ojo">${inl(x.slice(2))}</div>`)}else{cierra();p.push(x)}});cp();cierra();return out.join('')}).join('')}
const palabras=c=>c.s.reduce((a,x)=>a+x[2].split(/\s+/).length,0);
const aro=(n,t)=>{const C=2*Math.PI*15;return`<svg class="lb-aro${n>=t?' ok':''}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15"/><circle class="a" cx="20" cy="20" r="15" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-n/t)}"/><path d="M13.5 20.5l4.5 4.5 8.5-9.5" pathLength="1"/></svg>`};

function html(id,{cerrado=false,refs=true}={}){const c=CAP[id];if(!c)return'';const R=[],v=leido()[id]||[];
 const cuerpo=c.s.map(([t,r,x],i)=>{const ab=!cerrado&&i===0;return`<section class="lb-s${ab?' on':''}${v.includes(i)?' ok':''}" data-i="${i}"><button class="lb-q" aria-expanded="${ab}"><span class="lb-n"><em>${i+1}</em><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg></span><span class="lb-tt"><b>${t}</b><small>${r}</small></span><i class="lb-ch"></i></button><div class="lb-c"><div class="lb-x"><div class="lb-i">${texto(x,R)}<span class="lb-fin"></span></div></div></div></section>`}).join('');
 CAP[id]._r=R;
 return`<article class="libro lcard" data-cap="${id}"><header class="lb-h"><span class="lb-pr">${aro(v.length,c.s.length)}</span><div><h3>${c.t||'Lectura a fondo'}</h3><p class="muted small" style="margin:0"><span class="lb-ct2">${v.length} de ${c.s.length}</span> apartados leídos · ${Math.max(1,Math.round(palabras(c)/190))} min de lectura</p></div><button class="btn small lb-all">Abrir todo</button></header>${cuerpo}
 ${refs?`<details class="lb-refs"><summary>Bibliografía de este tema <span>${R.length}</span></summary><ol class="refs">${R.map(k=>`<li data-ref="${k}">${refHTML(k)}</li>`).join('')}</ol></details>`:''}</article>`}

/* ---------- Comportamiento: abrir, marcar como leído, citas y términos ---------- */
let obs=null;
function wire(root){const L=$('.libro',root);if(!L)return;const id=L.dataset.cap,c=CAP[id];if(obs)obs.disconnect();
 const abre=(s,on)=>{s.classList.toggle('on',on);$('.lb-q',s).setAttribute('aria-expanded',on)};
 const todo=$('.lb-all',L),rot=()=>{const a=$$('.lb-s',L).every(s=>s.classList.contains('on'));todo.textContent=a?'Cerrar todo':'Abrir todo';return a};
 $$('.lb-q',L).forEach(q=>q.onclick=()=>{const s=q.parentNode;abre(s,!s.classList.contains('on'));rot()});
 todo.onclick=()=>{const a=rot();$$('.lb-s',L).forEach(s=>abre(s,!a));rot()};rot();
 if('IntersectionObserver'in window){obs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const s=e.target.closest('.lb-s');if(!s.classList.contains('on'))return;
  if(s._t)return;s._t=setTimeout(()=>{s._t=0;if(!document.contains(s)||!s.classList.contains('on'))return;if(marca(id,+s.dataset.i)){s.classList.add('ok','nuevo');const n=(leido()[id]||[]).length;$('.lb-pr',L).innerHTML=aro(n,c.s.length);$('.lb-ct2',L).textContent=`${n} de ${c.s.length}`;if(n===c.s.length)toast('Terminaste la lectura de este tema')}},1400)}),{threshold:1});
  $$('.lb-fin',L).forEach(f=>obs.observe(f))}
 $$('.lb-ct',L).forEach(b=>b.onclick=()=>{const k=b.dataset.ref,li=$(`.refs li[data-ref="${k}"]`,root);if(!li)return;const d=li.closest('details');if(d)d.open=true;viaja(li)});
 $$('.lb-tm',L).forEach(b=>b.onclick=()=>accion(b.dataset.ac))}

/* Lleva la vista a una parte del dibujo, la hace brillar y ofrece volver a la lectura */
let regreso=0,pillT=null;
function viaja(el,foco){if(!el)return;regreso=scrollY;const f=foco||el;
 el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:el.getBoundingClientRect().height>innerHeight*.8?'start':'center'});
 f.classList.remove('lb-foco');void f.getBoundingClientRect();f.classList.add('lb-foco');setTimeout(()=>f.classList.remove('lb-foco'),2600);
 let p=$('#lbVolver');if(!p){p=document.createElement('button');p.id='lbVolver';p.className='lb-volver';p.innerHTML=`${svgI('back',18)}Volver a la lectura`;document.body.appendChild(p)}
 p.onclick=()=>{p.classList.remove('on');window.scrollTo({top:regreso,behavior:'smooth'})};requestAnimationFrame(()=>p.classList.add('on'));clearTimeout(pillT);pillT=setTimeout(()=>p.classList.remove('on'),20000)}
const quita=()=>{const p=$('#lbVolver');if(p)p.classList.remove('on')};
addEventListener('hashchange',quita);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('lb-tm')){e.preventDefault();e.target.click()}});

/* ---------- Acciones de los términos ---------- */
const clic=el=>{if(el&&!el.classList.contains('on'))el.click();return el};
const derivar=(box,ls,col)=>{$$('.hl',box).forEach(r=>{const on=ls.includes(r.dataset.lead);r.style.fill=on?col+'2e':'transparent';r.style.stroke=on?col:'transparent'})};
const ACT={
 ir:a=>{location.hash=a},
 r:a=>{const i=RITMOS_PLANO.findIndex(x=>x.n===a);if(i>=0)location.hash='#aprender/atlas/'+i},
 pap:a=>{const sv=$('#papSvg');if(!sv)return;$$('[data-p]',sv).forEach(g=>g.classList.toggle('apaga',g.dataset.p!==a));clearTimeout(sv._t);sv._t=setTimeout(()=>$$('[data-p]',sv).forEach(g=>g.classList.remove('apaga')),6000);viaja(sv.closest('.lcard'),$(`[data-p="${a}"]`,sv))},
 cara:a=>{const b=$(`#terr .chip[data-t="${a}"]`);clic(b);viaja(innerWidth<821?$('#hfWrap'):$('#ecgDer'),$('#hfWrap'))},
 todas:()=>{clic($('#terrAll'));viaja($('#ecgDer').closest('.lcard'),$('#hfWrap'))},
 lead:a=>{const box=$('#ecgDer');$$('#terr .chip.on').forEach(x=>x.click());derivar(box,a.split('+'),'#0a84ff');const t=$('#terrOut');if(t)t.innerHTML='Derivación resaltada: <b>'+a.split('+').map(x=>({I:'DI',II:'DII',III:'DIII'})[x]||x).join(', ')+'</b>';viaja(box);const r=$(`.hl[data-lead="${a.split('+')[0]}"]`,box);if(r)box.scrollTo({left:Math.max(0,r.getBoundingClientRect().left-box.getBoundingClientRect().left+box.scrollLeft-40),behavior:'smooth'})},
 el:a=>{const[m,k]=a.split('.');const b=$(`#elMode [data-m="${m}"]`);if(b&&!b.classList.contains('on'))b.click();setTimeout(()=>{const d=k&&$(`.eld[data-k="${k}"]`);if(d)d.onclick();viaja($('#elSvg'),d||$('#elSvg'))},60)},
 err:a=>{const b=$('#elMode [data-m="err"]');if(b&&!b.classList.contains('on'))b.click();setTimeout(()=>{const x=$(`#errSeg [data-e="${a}"]`);if(x)x.click();viaja($('#elInfo'))},60)},
 onda:a=>{const b=$(`#waveChips .chip[data-w="${a}"]`);if(b)b.click();viaja($('#beat'),$(`#beat .reg[data-w="${a}"]`)||$('#beat'))},
 otro:a=>{const x=$$('.xw')[+a];viaja(x)},
 k:a=>{ion('k',a)},ca:a=>{ion('ca',a)},
 cmp:a=>{const[h,i]=a.split('.');const b=$(`#${h} .seg [data-i="${i}"]`);if(b)b.click();viaja($('#'+h).closest('.lcard'),$(`#${h} .cmp-view`))},
 fc:a=>{const s=$('#rate');s.value=a;s.oninput();viaja(s.closest('.lcard'),$('#rateStrip'))},
 eje:a=>{a.split('.').forEach(x=>{const b=$(`#axisCtl button[data-l="${x.slice(0,-1)}"][data-v="${x.endsWith('+')?1:-1}"]`);if(b)b.click()});viaja($('#axisSvg'))},
 qt:a=>{const[q,f,s]=a.split('.');$('#qtIn').value=q;$('#hrIn').value=f;$('#sexIn').value=s;$('#qtIn').oninput();viaja($('#qtIn').closest('.lcard'),$('#qtOut'))},
 m:a=>marcas(a),
 d:a=>doce(a),
 mon:()=>{const b=$('#fMon')||$('#mMon');if(b)b.click()},
 ver:a=>viaja($(a)),
 v:a=>{const[i,l]=a.split('.');const box=$('#vTr'+i);capa(box,(l||'').split('+'));viaja(box)},
 cl:a=>{const s=$('#cL');if(s){s.value=a;s.onchange({target:s});viaja($('#cView'))}}
};
function ion(t,v){const b=$(`#ioSeg [data-i="${t}"]`);if(b&&!b.classList.contains('on'))b.click();const r=$('#ioR');r.value=v;r.oninput();viaja(r.closest('.lcard'),$('#ioStrip'))}
function accion(a){const k=a.indexOf(':'),n=k<0?a:a.slice(0,k),v=k<0?'':a.slice(k+1);if(ACT[n])ACT[n](v)}

/* ---------- Marcas sobre los trazos del atlas: el motor dice dónde empieza cada onda ---------- */
let tr=null;                                    // trazo en pantalla {def,p,seed,box,seg}
const trazo=o=>{tr=o},TR=()=>tr;
const NL=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const COL={P:'#0a84ff',QRS:'#ff375f',T:'#30b0c7',PR:'#5e5ce6',RR:'#ff9f0a',ST:'#ff9f0a',linea:'#bf5af2',espiga:'#30d158',Pr:'#0a84ff',QT:'#bf5af2',pausa:'#ff9f0a'};
const NOM={P:'Onda P',QRS:'Complejo QRS',T:'Onda T',PR:'Intervalo PR',RR:'Intervalo R–R',ST:'Segmento ST',linea:'Línea de base entre los QRS',espiga:'Espícula del marcapasos',Pr:'Onda P retrógrada',QT:'Intervalo QT',pausa:'Pausa'};
function vista(v){const b=$(`${tr.seg} button[data-v="${v}"]`);if(b&&!b.classList.contains('on'))b.click()}
function tiempos(tipo,tr=TR()){const g=new ECGM.Gen(tr.def,{...(tr.p||{})},tr.seed||4242);g.ensure(11);const A=g.A,V=g.Vn,R=[];
 const pw=e=>{const a=Math.min(...e.m.map(c=>c.t-2.4*c.s)),b=Math.max(...e.m.map(c=>c.t+2.4*c.s));return[e.t+a/1000,e.t+b/1000]};
 const mo=e=>e.m||g.morph(e.k),qd=e=>e.t+(mo(e).qrsDur||90)/1000;
 const tw=e=>{const m=mo(e),rr=Math.min(2,Math.max(.28,e.rr||.8)),qt=Math.max(m.qrsDur+120,m.qtc*Math.sqrt(rr)*1000),tp=qt-2.3*m.tw.s2;return[e.t+(tp-2*m.tw.s1)/1000,e.t+(tp+2*m.tw.s2)/1000]};
 if(tipo==='P')A.forEach(e=>R.push(pw(e)));
 if(tipo==='QRS')V.forEach(e=>R.push([e.t-.01,qd(e)]));
 if(tipo==='T')V.forEach(e=>R.push(tw(e)));
 if(tipo==='ST')V.forEach(e=>R.push([qd(e),Math.max(qd(e)+.04,tw(e)[0])]));
 if(tipo==='QT')V.forEach(e=>R.push([e.t,tw(e)[1]]));
 if(tipo==='PR')V.forEach(e=>{const p=A.filter(a=>a.t<e.t&&e.t-a.t<.5).pop();if(p)R.push([pw(p)[0],e.t])});
 if(tipo==='RR')for(let i=1;i<V.length;i++)R.push([V[i-1].t+.03,V[i].t+.03]);
 if(tipo==='linea')for(let i=1;i<V.length;i++)R.push([qd(V[i-1])+.02,V[i].t-.02]);
 if(tipo==='pausa'){const d=V.slice(1).map((e,i)=>e.t-V[i].t),s=d.slice().sort((a,b)=>a-b),md=s[Math.floor(s.length/2)]||1;d.forEach((x,i)=>{if(x>md*1.35)R.push([V[i].t+.03,V[i+1].t+.03])})}
 if(tipo==='Pr')V.forEach(e=>{(mo(e).extras||[]).filter(x=>x.kind==='g'&&x.leads&&x.leads.II).forEach(x=>R.push([e.t+(x.t-2.4*x.s)/1000,e.t+(x.t+2.4*x.s)/1000]))});
 if(tipo==='espiga'){A.filter(e=>e.spike).forEach(e=>R.push([e.t-.03,e.t+.03]));V.forEach(e=>{if(mo(e).spike)R.push([e.t-.04,e.t+.02])})}
 const entero=['RR','PR','QT','pausa'].includes(tipo);return R.map(([a,b])=>[a-.4,b-.4]).filter(([a,b])=>entero?a>=0&&b<=10:b>0&&a<10).map(([a,b])=>[Math.max(0,a),Math.min(10,b)])}
function marcas(lista){if(!tr)return;vista('tira');const box=$(tr.box);setTimeout(()=>{const sv=$('svg',box);if(!sv)return;$$('.lb-mk',sv).forEach(x=>x.remove());const ts=lista.split('+'),H=sv.viewBox.baseVal.height;
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','lb-mk');let n=0;
 g.innerHTML=ts.map(t=>tiempos(t).map(([a,b],i)=>{const x=10+a*25,w=Math.max(.8,(b-a)*25),c=COL[t],iv=['RR','PR','QT','pausa'].includes(t);n++;
  return iv?`<g style="--d:${i*70}ms"><path d="M${x.toFixed(2)} ${H-5.6}v1.6h${w.toFixed(2)}v-1.6" fill="none" stroke="${c}" stroke-width=".45"/>${w>6||t==='PR'?`<text x="${(x+w/2).toFixed(2)}" y="${H-1.2}" text-anchor="middle" font-size="2.5" font-weight="700" fill="${c}">${((b-a)).toFixed(2)} s</text>`:''}</g>`
   :`<rect style="--d:${i*70}ms" x="${x.toFixed(2)}" y="6" width="${w.toFixed(2)}" height="${H-9}" rx=".9" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width=".28"/>`}).join('')).join('');
 sv.appendChild(g);leyenda(box,ts.map(t=>[NOM[t],COL[t]]),n?'':'En este trazo no se ve.');viaja(box)},40)}
function capa(box,ls){const sv=$('svg',box);if(!sv)return;$$('.lb-mk',sv).forEach(x=>x.remove());const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','lb-mk');
 g.innerHTML=ls.map((l,i)=>{const n=NL.indexOf(l);if(n<0)return'';const c=Math.floor(n/3),r=n%3;return`<rect style="--d:${i*90}ms" x="${10.4+c*62.5}" y="${5.4+r*30}" width="61.7" height="29.2" rx="2" fill="#0a84ff" fill-opacity=".15" stroke="#0a84ff" stroke-width=".5"/>`}).join('');sv.appendChild(g);
 const n=NL.indexOf(ls[0]);if(n>=0){const w=box.scrollWidth;box.scrollTo({left:Math.max(0,w*(Math.floor(n/3)*62.5)/264-10),behavior:'smooth'})}}
function doce(a){if(!tr)return;vista('doce');const box=$(tr.box);setTimeout(()=>{const ls=a.split('+');capa(box,ls);leyenda(box,[[ls.map(l=>({I:'DI',II:'DII',III:'DIII'})[l]||l).join(', '),'#0a84ff']]);viaja(box)},40)}
function leyenda(box,l,nota){let d=box.parentNode.querySelector('.lb-ley');if(!d){d=document.createElement('div');d.className='lb-ley';box.insertAdjacentElement('afterend',d)}
 d.innerHTML=l.map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')+(nota?`<span class="muted">${nota}</span>`:'')+'<button class="lb-lim">Quitar marcas</button>';
 $('.lb-lim',d).onclick=()=>{$$('.lb-mk',box).forEach(x=>x.remove());d.remove()}}

/* ---------- Dónde va cada lectura ---------- */
const pon=(ref,h,pos='afterend')=>{if(ref)ref.insertAdjacentHTML(pos,h)};
{const orig=LEC.mount;LEC.mount=(el,g,i,base,title)=>{orig(el,g,i,base,title);const sc=$('.screen',el);if(!sc)return;const id=g+'/'+sc.dataset.id;
 if(g==='lectura'){casoEnlaces(el,sc.dataset.id);return}
 if(!CAP[id])return;
 if(id==='fundamentos/papel'){const g2=$('.grid2',sc),fig=$('.fig-izq',sc);const w=document.createElement('div');w.className='lb-2';g2.before(w);w.innerHTML=html(id);const d=document.createElement('div');d.className='lb-pega';d.appendChild(fig);w.appendChild(d)}
 else pon($('.sec-head,.step-head',sc),html(id));
 wire(sc)}}
const REL={fa:['Fibrilación auricular'],flutter:['Flutter auricular'],tsv:['Taquicardia por reentrada intranodal'],mob2:['Bloqueo auriculoventricular de segundo grado Mobitz II']};
const PASOREL={iam:[5,'Segmento ST y onda T'],peri:[5,'Segmento ST y onda T'],hk:[-1,'Electrolitos en vivo'],bri:[4,'Complejo QRS'],wellens:[5,'Segmento ST y onda T'],brugada:[5,'Segmento ST y onda T'],wpw:[3,'Onda P e intervalo PR'],qtlargo:[6,'Intervalo QT'],digital:[6,'Intervalo QT'],post:[5,'Segmento ST y onda T'],hipok:[-1,'Electrolitos en vivo'],tep:[2,'Eje eléctrico'],osborn:[-2,'Ondas e intervalos'],repol:[-3,'Variantes normales']};
function casoEnlaces(el,sid){const i=+String(sid).replace('caso','')-1,c=LEC.CASES[i],ex=$('#explain',el);if(!c||!ex)return;
 const l=[];(REL[c.id]||[]).forEach(n=>l.push([`#aprender/atlas/${RITMOS_PLANO.findIndex(r=>r.n===n)}`,n]));const p=PASOREL[c.id];if(p)l.push([p[0]>=0?'#aprender/pasos/'+p[0]:p[0]===-1?'#aprender/fundamentos/4':p[0]===-2?'#aprender/fundamentos/3':'#aprender/variantes',p[1]]);
 if(!l.length){const d=c.diagnostico.toLowerCase();RITMOS_PLANO.forEach((r,k)=>{if(d.includes(r.n.toLowerCase().replace(/ \(.*\)/,''))&&!l.length)l.push(['#aprender/atlas/'+k,r.n])})}
 if(!l.length)return;
 const mo=new MutationObserver(()=>{if(!ex.hidden&&ex.innerHTML&&!$('.lb-mas',ex))ex.insertAdjacentHTML('beforeend',`<div class="lcard lb-mas"><h4>Para profundizar</h4><div class="chips" style="margin:0">${l.map(([h,t])=>`<a class="chip" href="${h}">${t} ›</a>`).join('')}</div></div>`)});mo.observe(ex,{childList:true,attributes:true})
 if(!ex.hidden)ex.appendChild(document.createComment(''))}

{const orig=APR.route;APR.route=(el,parts)=>{const r=orig(el,parts);const[sec,a]=parts;
 try{
 if(sec==='atlas'&&a!=null&&a!==''){const R=RITMOS_PLANO[+a];if(R&&CAP['r/'+R.n]){const id='r/'+R.n;trazo({def:RDEF[R.n].def,p:RDEF[R.n].p,box:'#ftr',seg:'#fseg'});pon($('.sec-head',el),html(id,{refs:false}));biblioFicha(el,id);wire(el)}}
 if(sec==='variantes'&&CAP.variantes){pon($('.lec',el),html('variantes'),'afterbegin');wire(el)}
 if(sec==='marcapasos'){if(a!=null&&a!==''){const x=(window.MP_RITMOS||[])[+a],id='mp/'+a;if(x&&CAP[id]){trazo({def:x.def,p:x.p,seed:91,box:'#mtr',seg:'#mseg'});pon($('.sec-head',el),html(id));wire(el)}}
  else if(CAP.marcapasos){const w=$('.alist',el);if(w){w.insertAdjacentHTML('beforebegin',`<div class="lec" style="margin-top:20px">${html('marcapasos')}</div>`);wire(el)}}}
 if(sec==='algoritmos'){const id='alg/'+(a||'paro');if(CAP[id]){const m=$('#aRe',el);if(m){m.closest('.actions').insertAdjacentHTML('afterend',html(id,{cerrado:true}));wire(el)}}}
 if(sec==='comparar')comparar(el);
 if(sec==='bolsillo')bolsillo(el);
 if(sec==='biblio')biblio(el);
 }catch(e){console.error(e)}
 return r}}
function biblioFicha(el,id){const R=CAP[id]._r,h=$$('.lcard h4',el).find(x=>x.textContent==='Bibliografía');const li=R.map(k=>`<li data-ref="${k}">${refHTML(k)}</li>`).join('');
 if(h){const u=$('.refs',h.parentNode),gpc=$$('li',u).filter(x=>/Abrir guía/.test(x.textContent)).map(x=>x.outerHTML).join('');u.outerHTML=`<ol class="refs" style="padding-left:20px">${li}${gpc}</ol>`}
 else{const f=$('.lfoot',el);if(f)f.insertAdjacentHTML('beforebegin',`<div class="lcard"><h4>Bibliografía</h4><ol class="refs" style="padding-left:20px">${li}</ol></div>`)}}

/* Comparador: cómo distinguir cada par */
const PAR={};
function comparar(el){const a=$('#cA'),b=$('#cB');if(!a)return;const pinta=()=>{const x=RITMOS_PLANO[+a.value].n,y=RITMOS_PLANO[+b.value].n,t=PAR[x+'|'+y]||PAR[y+'|'+x];let c=$('#lbPar');if(c)c.remove();if(!t)return;const R=[];
  $('#cView').insertAdjacentHTML('beforebegin',`<div class="lcard libro lb-par" id="lbPar"><p class="eyebrow">Cómo distinguirlos</p>${texto(t,R)}<ol class="refs lb-mini">${R.map(k=>`<li data-ref="${k}">${refHTML(k)}</li>`).join('')}</ol></div>`);
  $$('#lbPar .lb-tm').forEach(q=>q.onclick=()=>accion(q.dataset.ac));$$('#lbPar .lb-ct').forEach(q=>q.onclick=()=>{const l=$(`#lbPar li[data-ref="${q.dataset.ref}"]`);l.classList.add('lb-foco');setTimeout(()=>l.classList.remove('lb-foco'),2400)})};
 [a,b].forEach(s=>s.addEventListener('change',()=>setTimeout(pinta,0)));$$('#cPares .chip').forEach(c=>c.addEventListener('click',()=>setTimeout(pinta,0)));pinta()}
/* Guía de bolsillo: cada bloque enlaza a su lectura completa */
const BOLREL={'Valores normales':['#aprender/fundamentos/3','Ondas e intervalos'],'Frecuencia':['#aprender/pasos/1','Frecuencia'],'Eje con DI y aVF':['#aprender/pasos/2','Eje eléctrico'],'Crecimientos':['#aprender/pasos/4','Complejo QRS'],'Bloqueos de rama y fasciculares':['#aprender/pasos/4','Complejo QRS'],'Infarto con elevación del ST':['#aprender/pasos/5','Segmento ST y onda T'],'Equivalentes de oclusión':['#aprender/pasos/5','Segmento ST y onda T'],'Electrolitos':['#aprender/fundamentos/4','Electrolitos en vivo'],'Otros patrones que no se olvidan':['#aprender/pasos/5','Segmento ST y onda T'],'Dosis del soporte vital avanzado (adulto)':['#aprender/algoritmos','Algoritmos de urgencia']};
function bolsillo(el){const L=$('#bList',el);if(!L)return;const pinta=()=>{$$('h4',L).forEach(h=>{const t=h.textContent.trim().replace(/\s*\d+$/,''),b=BOLREL[t];const c=h.closest('details,.lcard');if(b&&c&&!$('.lb-bol',c))c.insertAdjacentHTML('beforeend',`<p class="lb-bol"><a href="${b[0]}">Leerlo completo: ${b[1]} ›</a></p>`)})};pinta();new MutationObserver(pinta).observe(L,{childList:true})}
/* Bibliografía general: todas las fuentes citadas */
const GRUPOS=[['Casos de la semana','CHA VAL EMB PACES ATA AVR BCC MAT RIVA'],['Libro de base y técnica del registro','GOL KLI MASON BAT ART'],['Ondas, conducción, hipertrofia y repolarización','SUR RAU HAN BAY PEG MAC GIN OSB JWS POS DREW OND'],['Corazón en grande','AUR CCS STE HEMI MEEK ANAT CAVA OREJ TROM VDE DOM BIR DESC NIK'],['Isquemia e infarto','UDMI SCAA SCAE WAG SGA SMI MEY WIN WEL ASL'],['Arritmias y conducción','FAA FAE TSV TSVA TV BRADI BRUG VER BASEL WCT REV PROC RIVH'],['Marcapasos','MP FIS CSP'],['Electrolitos','HK UKKA MHRA POT DUR KUK'],['Pericardio y tromboembolia pulmonar','PERI TEPA TEPE'],['Deportistas y niños','ATL DRZ RIJ DIC'],['Reanimación','ALS ESP PALS'],['Casos nuevos del monitor','ANA SEP ICC NTX HEM HTE HKA AHO DES']];
function biblio(el){const o=$('ol.refs',el);if(!o)return;o.outerHTML=GRUPOS.map(([t,l])=>`<p class="eyebrow" style="margin-top:18px">${t}</p><ul class="refs" style="padding-left:20px">${l.split(' ').map(k=>`<li>${refHTML(k)}</li>`).join('')}</ul>`).join('')}
return{add,CAP,REF,PAR,html,wire,accion,refHTML,texto,tiempos}})();
window.LIBRO=LIBRO;
