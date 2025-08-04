import axios from "axios";

export const apiinstance=axios.create({})
export const apiconnector=(method,url,bodydata,headers,params)=>{
    return apiinstance({
        method,
        url,
        data:bodydata?bodydata:null,
        headers:headers?headers:null,
        params:params?params:null
    })

}