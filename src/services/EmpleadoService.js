import { environment } from "@/environments/environment";
import axios from "axios";

export default class EmpleadoService {
  loadPerfil() {
    return new Promise(function (resolve, reject) {
      let request = "api/Empleados/PerfilEmpleado";
      let url = environment.url + request;
      let token = localStorage.getItem("token");
      if (!token) {
        reject("No se encontró token de autenticación.");
        return;
      }
      axios
        .get(url, { headers: { Authorization: `Bearer ${token}` } })
        .then((response) => {
          let perfil = response.data;
          resolve(perfil);
        })
        .catch((error) => {
          reject(error);
        });
    });
  }

  loadSubordinados() {
    return new Promise(function (resolve, reject) {
      let request = "api/Empleados/Subordinados";   
        let url = environment.url + request;
        let token = localStorage.getItem("token");
        if (!token) {
            reject("No se encontró token de autenticación.");
            return;
        }
        axios
        .get(url, { headers: { Authorization: `Bearer ${token}` } })
        .then((response) => {
          let subordinados = response.data;
          resolve(subordinados);
        })
        .catch((error) => {
          reject(error);
        });
    });
  } 
}