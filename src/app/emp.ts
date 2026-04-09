import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Emp {
  constructor(private http:HttpClient){}

  url="http://localhost:5136/api/Employee/FetchE";
  FetchEmpList()
  {
    return this.http.get(this.url);
  }

  url2="http://localhost:5136/api/Employee/AddE";
  AddNewEmp(data:any)
  {
    return this.http.post<any>(this.url2,data);
  }

  murl="http://localhost:5136/api/Manager/FetchM";
  FetchManagerList()
  {
    return this.http.get(this.murl);
  }

  durl="http://localhost:5136/api/Employee/DeleteEmp";
  DeleteEmp(id:any){
    return this.http.delete<any>(`${this.durl}/${id}`);
  }
}
