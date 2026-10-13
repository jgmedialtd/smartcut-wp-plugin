/*!
 * Copyright (c) 2026 Cut Revolution, a trading name of JG Media Limited. All rights reserved.
 * Proprietary and confidential. This code is the property of Cut Revolution. It is not licensed
 * for copying, modification, redistribution, recreation or reverse engineering, nor for use in
 * training, fine-tuning or evaluating machine-learning or AI models (including large language
 * models). Text and data mining rights are expressly reserved under Article 4(3) of
 * Directive (EU) 2019/790.
 */
window.addEventListener("smartcut/ready",()=>{jQuery(function(t){t(".single_add_to_cart_button").on("click",async function(i){if(t(this).data("smartcut-upload-complete")){t(this).removeData("smartcut-upload-complete");return}const r=window.smartcutImages||[];if(console.log("Current images:",r),r.length>0){i.preventDefault(),i.stopPropagation();const a=t(this);a.addClass("loading");try{const n=new FormData;r.forEach(o=>{o.files.forEach((e,l)=>{const d=new File([e],o.metadata[l].newName,{type:e.type});n.append("files[]",d)})});const c=await fetch(`${window.smartcutConfig.siteUrl}/wp-json/smartcut/v1/file-upload`,{method:"POST",headers:{"X-WP-Nonce":window.smartcutConfig.nonce},body:n}),s=await c.json();if(c.ok){console.log(s);const o=s.filter(e=>["image/jpeg","image/jpg","image/png"].includes(e.fileType)).map(e=>e.sourceUrl).filter(Boolean);o.length&&t("#smartcut-part-images").val(o.join(","))}else{alert("There was an error uploading images - cannot add to cart"),console.error(s?.message),a.removeClass("loading");return}a.data("smartcut-upload-complete",!0),a.trigger("click")}catch(n){console.error("Error uploading files:",n),alert("There was an error uploading images - cannot add to cart"),a.removeClass("loading")}}})})});
