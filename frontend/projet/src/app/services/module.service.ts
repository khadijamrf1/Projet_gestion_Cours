import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Module {
  id?: number;
  name: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  private apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  // GET tous les modules pour étudiant
  getAllModules(): Observable<Module[]> {
    return this.http.get<Module[]>(`${this.apiUrl}/etudiant/modules`, { withCredentials: true });
  }

  // GET modules du prof connecté
  getMyModules(): Observable<Module[]> {
    return this.http.get<Module[]>(`${this.apiUrl}/prof/modules`, { withCredentials: true });
  }

  // POST ajouter un module
  addModule(module: Module): Observable<Module> {
    return this.http.post<Module>(`${this.apiUrl}/prof/modules`, module, { withCredentials: true });
  }

  // PUT modifier un module
  updateModule(id: number, module: Module): Observable<Module> {
    return this.http.put<Module>(`${this.apiUrl}/prof/modules/${id}`, module, { withCredentials: true });
  }

  // DELETE module
  deleteModule(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/prof/modules/${id}`, { withCredentials: true });
  }
}
