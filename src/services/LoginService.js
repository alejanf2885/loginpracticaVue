import { environment } from "@/environments/environment";
import axios from "axios";

export default class LoginService {
  onLogin(userForm) {
    return new Promise(function (resolve, reject) {
      let request = "Auth/Login/";
      let url = environment.url + request;
      let token = null;
     
      axios.post(url, userForm).then((response) => {
        token = response.data.response;
        resolve(token);
      }).catch((error) => {
        reject(error);
      });
    });
  }
}
