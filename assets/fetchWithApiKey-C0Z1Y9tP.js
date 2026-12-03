async function t(c,e={}){return fetch(c,{...e,credentials:"include",headers:{Accept:"application/json",...e.headers}})}export{t as f};
