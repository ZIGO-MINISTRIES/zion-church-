function followUpAction(source){
  return {label:"Follow up",fn:async (r,refresh)=>{
    const actor=DB.user.id;
    const [team,history]=await Promise.all([
      DB.list("profiles",{filter:{role:"admin",status:"active"}}),
      DB.list("care_followups",{filter:{source,submission_id:r.id}})
    ]);
    if(DB.user?.id!==actor || !DB.isAdmin())return;
    const current=history[0];
    const owner=h("select",null,team.map(p=>h("option",{value:p.id,selected:p.id===(current?.assigned_to||actor)},p.full_name)));
    const state=h("select",null,["assigned","in-progress","completed"].map(x=>h("option",{value:x,selected:x===current?.status},cap(x))));
    const note=h("textarea",{rows:5,maxLength:4000,value:current?.note||""});
    const save=h("button",{class:"btn primary",type:"submit"},"Save follow-up");
    const err=h("p",{role:"alert"});
    const dialog=modal({title:"Confidential follow-up",body:h("form",{class:"stack",onsubmit:async ev=>{
      ev.preventDefault();
      if(save.disabled||DB.user?.id!==actor||!DB.isAdmin())return;
      save.disabled=true;
      try{
        const data={assigned_to:owner.value,note:note.value.trim(),status:state.value};
        if(current) await DB.update("care_followups",current.id,data);
        else await DB.insert("care_followups",{source,submission_id:r.id,...data});
        dialog.close();refresh();toast("Follow-up saved","ok");
      }catch{err.textContent="Could not save. Refresh the list before retrying.";save.disabled=false;}
    }},h("p",null,r.details||r.request||r.text||r.name),plainField("Assigned to",owner),plainField("Follow-up status",state),plainField("Private team note",note),err,save)});
  }};
}
function applicationsView(){
  const decide=decision=>async(row,refresh)=>{
    if(!await confirmBox((decision==="approved"?"Approve":"Reject")+" this membership application?","Confirm"))return;
    await DB.update("requests",row.id,{application_decision:decision});refresh();
  };
  return crud("requests",{filter:{kind:"membership"},canAdd:false,canEdit:false,canDelete:false,
    cols:["created_at","name","email","phone","details","application_decision","status"],actions:[
    {label:"Approve",show:r=>!r.application_decision,fn:decide("approved")},
    {label:"Reject",show:r=>!r.application_decision,fn:decide("rejected")},
    followUpAction("requests"),
  ]});
}
function programSchedule(){
  return lazy(async()=>{
    const load=()=>DB.list("prayer_programs",{filter:{status:"published"},order:["starts_at",true]});
    let rows;
    try{rows=await load()}catch(error){
      if(error.code!=="57014"&&error.code!=="PGRST003"&&!/timeout|failed to fetch/i.test(error.message||""))throw error;
      await new Promise(resolve=>setTimeout(resolve,650));
      rows=await load();
    }
    const upcoming=rows.filter(r=>Date.parse(r.ends_at)>Date.now());
    if(!upcoming.length)return emptyState(t("daily.empty"),"");
    return h("div",{class:"grid g2"},upcoming.map(r=>h("article",{class:"card stack",...managedRecord("programs",r.id)},
      h("small",null,fmtDateTime(r.starts_at)+" to "+fmtDateTime(r.ends_at)+" IST"),
      h("h2",null,r.title),h("p",null,r.details||""),
      /^https:\/\//i.test(r.join_url)?h("a",{class:"btn primary",href:r.join_url,target:"_blank",rel:"noopener noreferrer"},"Join online"):null)));
  });
}
