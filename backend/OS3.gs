/** Pixel Lab: extensión aditiva sobre db_() de DonProfesor. */
function os3Api_(p) {
 const ss=db_(),schemas={OS3_Accesos:['Sesión ID','Nombre','Token cifrado','Creada'],OS3_Avance:['Sesión ID','Nombre','Actividad','Reporte ID','Recibido','Acreditados JSON','Estado 1','Secuencia','Estado 2','Estado 3'],OS3_Resumen:['Nombre','Actividad','Misiones','Total','Último avance','Identificador interno','Nivel 1','Nivel 2','Nivel 3','Nivel 4','Nivel 5','Nivel 6','Nivel 7','Nivel 8','Intentos','Errores','PNG'],OS3_Envios:['Reporte ID','Recibido','Nombre','Actividad','Misiones','Total','Intentos','Errores']};
 Object.keys(schemas).forEach(name=>{if(ss.getSheetByName(name))return;const s=ss.insertSheet(name);s.appendRow(schemas[name]);s.setFrozenRows(1);s.getRange(1,1,1,schemas[name].length).setBackground('#17365d').setFontColor('white').setFontWeight('bold');s.setColumnWidths(1,schemas[name].length,150);if(name==='OS3_Accesos'||name==='OS3_Avance')s.hideSheet();});
 const rows=s=>s.getLastRow()>1?s.getRange(2,1,s.getLastRow()-1,s.getLastColumn()).getValues():[];
 const accesses=ss.getSheetByName('OS3_Accesos');
 if(p.action==='os3_register'){const name=String(p.name||'').normalize('NFKC').trim().replace(/\s+/g,' ');if(name.length<2||name.length>80)throw Error('Escribe tu nombre y apellido.');const id=Utilities.getUuid(),token=Utilities.getUuid()+Utilities.getUuid();accesses.appendRow([id,safe_(name),hash_(token),new Date()]);return {ok:true,session:id,token};}
 const person=rows(accesses).find(r=>r[0]===p.session&&r[2]===hash_(String(p.token||'')));if(!person)throw Error('Vuelve a escribir tu nombre para conectar el registro.');
 const sheet=ss.getSheetByName('OS3_Avance'),all=rows(sheet);
 if(p.action==='os3_load'){const r=all.find(x=>x[0]===person[0]&&x[2]==='pixel');return {ok:true,snapshot:r?JSON.parse(String(r[6])+String(r[8]||'')+String(r[9]||'')):null};}
 if(p.action!=='os3_save')throw Error('Operación no disponible.');const r=p.report;
 if(!r||!/^[-\w]{12,80}$/.test(r.id)||r.activity!=='pixel'||!Number.isSafeInteger(r.seq)||r.seq<1||!Array.isArray(r.credits)||!r.snapshot||r.snapshot.version!==1)throw Error('Avance inválido.');
 const credits=[...new Set(r.credits)],s=r.snapshot;
 if(credits.some(n=>!Number.isInteger(n)||n<1||n>40)||!Array.isArray(s.completed)||s.completed.some(n=>!Number.isInteger(n)||n<0||n>39)||credits.length!==new Set(s.completed).size||credits.some(n=>!s.completed.includes(n-1))||!Number.isInteger(s.current)||s.current<0||s.current>39)throw Error('Misiones inválidas.');
 const grid=(g,n)=>Array.isArray(g)&&g.length===n*n&&g.every(c=>Number.isInteger(c)&&c>=0&&c<8);
 if(!grid(s.free,32)||!s.drafts||!s.attempts||!s.errors||!Array.isArray(s.logs)||s.logs.length>80||String(s.freeCode||'').length>1000)throw Error('Diseño inválido.');
 Object.keys(s.drafts).forEach(key=>{const id=Number(key),d=s.drafts[key];if(!Number.isInteger(id)||id<0||id>39||!grid(d.grid,id<20?8:16)||String(d.code||'').length>1000)throw Error('Borrador inválido.');});
 const sum=obj=>Object.keys(obj).reduce((total,k)=>{const v=obj[k];if(!Number.isInteger(v)||v<0||v>100000)throw Error('Intentos inválidos.');return total+v;},0),attempts=sum(s.attempts),errors=sum(s.errors);
 const encoded=JSON.stringify(s);if(encoded.length>120000)throw Error('El avance es demasiado grande.');const index=all.findIndex(x=>x[0]===person[0]&&x[2]==='pixel');
 if(index>=0&&(all[index][3]===r.id||Number(all[index][7])>=r.seq))return {ok:true,duplicate:true,savedAt:new Date(all[index][4]).toISOString()};
 const previous=index>=0?JSON.parse(all[index][5]):[],merged=[...new Set([...previous,...credits])],now=new Date(),values=[person[0],person[1],'pixel',r.id,now,JSON.stringify(merged),encoded.slice(0,40000),r.seq,encoded.slice(40000,80000),encoded.slice(80000)];if(index<0)sheet.appendRow(values);else sheet.getRange(index+2,1,1,10).setValues([values]);
 const normalize=x=>String(x).normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('es'),sid=hash_(normalize(person[1])+'|pixel'),union=new Set(merged);all.filter(x=>normalize(x[1])===normalize(person[1])).forEach(x=>JSON.parse(x[5]).forEach(n=>union.add(n)));
 const summary=ss.getSheetByName('OS3_Resumen'),sr=rows(summary),si=sr.findIndex(x=>x[5]===sid),levels=Array.from({length:8},(_,i)=>[...union].filter(n=>Math.floor((n-1)/5)===i).length),v=[person[1],'Pixel Lab · Tercero',union.size,40,now,sid,...levels,attempts,errors,Math.max(0,Number(s.exports)||0)];
 if(si<0)summary.appendRow(v);else summary.getRange(si+2,1,1,v.length).setValues([v]);summary.hideColumns(6);summary.getRange(2,5,Math.max(1,summary.getLastRow()-1),1).setNumberFormat('yyyy-mm-dd hh:mm');ss.getSheetByName('OS3_Envios').appendRow([r.id,now,person[1],'Pixel Lab',merged.length,40,attempts,errors]);return {ok:true,savedAt:now.toISOString(),completed:union.size,total:40};
}
