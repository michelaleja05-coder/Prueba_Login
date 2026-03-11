import React, {useState} from "react";
import md5 from 'md5';
import 'bootstrap/dist/css/bootstrap.min.css';
import Cookies from "universal-cookie";
import axios from "axios";
import '../css/Login.css'
import { useNavigate } from 'react-router-dom';
import ReCAPTCHA from "react-google-recaptcha";


function Login(props)
{
    const [captchaToken, setCaptchaToken] = useState(null);

    const baseUrl = "http://localhost:5275/api/Usuarios"; 
    const navigate = useNavigate();
    const cookies = new Cookies();

    const [form, setForm]=useState({
        correo:'',
        password:''
    });
    const handleChange=e=>{
        const {name, value} = e.target;
        setForm({
        ...form,
        [name]: value        
    });
    console.log(form);
    }

         const onChangeCaptcha = (token) => {
            setCaptchaToken(token);
        };

const iniciarSesion=async()=>{

    //const url = `${baseUrl}/login/${form.correo}/${md5(form.password)}`;

     if (!captchaToken) {
      alert("Por favor, confirma que no eres un robot");
      return;
    }

    const loginData = {
        correo: form.correo,
        password: md5(form.password),
        captchaToken: captchaToken
    };    
     
   await axios.post(`${baseUrl}/login`, loginData)
        .then(response => {
            const respuesta = response.data;
            if (respuesta) {

                if (respuesta.correo === "admin@admin.com" && respuesta.password === "e3afed0047b08059d0fada10f400c1e5") 
                    {
                       
                cookies.set('id', respuesta.id, { path: '/' });
                cookies.set('nombre', respuesta.nombre, { path: '/' });                   
                    cookies.set('apellido_paterno', respuesta.apellido_paterno, {path: '/'});
                    cookies.set('correo', respuesta.correo, {path: '/'});
                    cookies.set('password', respuesta.password, {path: '/'});                    
                    alert(`Bienvenido: ${respuesta.nombre}`);

                    navigate('/listaPersonajes'); 
                }
            }
            else {
                    alert("Acceso denegado: No tienes permisos de administrador.");
                }
                
            })
    
    .catch(error=>{
      console.log(error);
      alert('El usuario o la contraseña no son correctos');
    })
  }


    return (
        <div className="containerPrincipal">
        <div className="containerLogin">
          <div className="form-group">
            <label>Correo: </label>
            <br />
            <input
              type="text"
              className="form-control"
              name="correo"
              onChange={handleChange}
              value={form.correo}
            />
            <br />
            <label>Contraseña: </label>
            <br />
            <input
              type="password"
              className="form-control"
              name="password"
              onChange={handleChange}
              value={form.password}
            />
            <br />
            <div className="d-flex justify-content-center mb-3">
                    <ReCAPTCHA
                        sitekey="6Lc6VYcsAAAAALPSTjGtRdglChymxUsuqdkPrvQG" 
                        onChange={onChangeCaptcha}
                    />
                </div>

            <button className="btn btn-primary w-100" onClick={()=>iniciarSesion()}>Iniciar Sesión</button>
          </div>
        </div>
      </div>
    );
}    

export default Login;