import { Pipe , PipeTransform} from "@angular/core";
// import { pipe } from "rxjs";


@Pipe({
 name : 'customtitle'
})
export class customtitle implements PipeTransform{
output : string = "" ;

transform(value: string, ...args: any[]) {
    
}
}