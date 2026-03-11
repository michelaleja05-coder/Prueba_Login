using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using PortalUsuariosApi.Context;
using PortalUsuariosApi.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace PortalUsuariosApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsuariosController : ControllerBase
    {

        public class LoginRequest
        {
            public string Correo { get; set; } = string.Empty;
            public string Password { get; set; } = string.Empty;
            public string CaptchaToken { get; set; } = string.Empty;
        }

        private readonly AppDbContext _context;

        public UsuariosController(AppDbContext context)
        {
            _context = context;
        }

      

        // GET: api/Usuarios
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Usuarios>>> GetUsuarios()
        {
            return await _context.usuarios.ToListAsync();
        }

        // GET: api/Usuarios/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Usuarios>> GetUsuario(int id)
        {
            var usuario = await _context.usuarios.FindAsync(id);

            if (usuario == null)
            {
                return NotFound();
            }

            return usuario;
        }

        // POST: api/Usuarios
        [HttpPost]
        public async Task<ActionResult<Usuarios>> PostUsuarios(Usuarios usuarios)
        {
            _context.usuarios.Add(usuarios);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetUsuario", new { id = usuarios.id }, usuarios);

        }

        // PUT: api/Usuarios/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUsuarios(int id, Usuarios usuarios)
        {
            if (id != usuarios.id)
            {
                return BadRequest();
            }

            _context.Entry(usuarios).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!UsuariosExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }
            return NoContent();
        }

        // DELETE: api/Usuarios/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUsuarios(int id)
        {
            var usuario = await _context.usuarios.FindAsync(id);
            if (usuario == null)
            {
                return NotFound();
            }

            _context.usuarios.Remove(usuario);
            await _context.SaveChangesAsync();

            return NoContent();
        }


        // GET: api/Usuarios/login/correo/password
        /*  [HttpGet("login/{correo}/{password}")]
          public async Task<ActionResult<Usuarios>> GetLogin(string correo, string password)
          {
              var usuario = await _context.usuarios
                  .FirstOrDefaultAsync(u => u.correo == correo && u.password == password);

              if (usuario == null)
              {
                  return NotFound("Correo o contraseña incorrectos.");
              }

              return Ok(usuario);
          }*/

        [HttpPost("login")]
        public async Task<ActionResult> Login([FromBody] LoginRequest request)
        {

            if (request == null) return BadRequest("Datos no recibidos");

            var isCaptchaValid = await ReCaptchaPassed(request.CaptchaToken);
            if (!isCaptchaValid)
            {
                return BadRequest("Validación de reCAPTCHA fallida.");
            }

            var usuario = await _context.usuarios.FirstOrDefaultAsync(u =>
                            u.correo == request.Correo && u.password == request.Password);

            if (usuario == null)
            {
                return NotFound("Correo o contraseña incorrectos.");
            }
            
            return Ok(usuario);
        }

        private bool UsuariosExists(int id)
        {
            return _context.usuarios.Any(e => e.id == id);
        }


        public async Task<bool> ReCaptchaPassed(string token)
        {
            using (var client = new HttpClient())
            {
                var secret = "6Lc6VYcsAAAAAB__DhDe4rJ3mqb3iVVJUaj823dv";
                var response = await client.PostAsync(
                    $"https://www.google.com/recaptcha/api/siteverify?secret={secret}&response={token}",
                    null
                );

                var jsonString = await response.Content.ReadAsStringAsync();
                return jsonString.Contains("\"success\": true");
            }
        }

    }


    }

       

    
