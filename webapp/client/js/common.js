var Utils = class Utils{

}
var AppDebug = class AppDebug{
    static log(obj){
        if(Configs.debug){
            console.log(obj);
        }
    }
}
