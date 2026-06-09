//Credenciales del Proyecto (Reemplaza con tus datos reales de Supabase)
const SUPABASE_URL = "https://rycnvjdqivjsztlfewyo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9dWPWMo7lxSCMz3OW1zzaA_LmgmlMqc";

// Inicializar el cliente global de Supabase
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Capturar elementos de la interfaz (DOM)
const personalForm = document.getElementById('personalForm');
const responseMessage = document.getElementById('responseMessage');
const btnSubmit = document.getElementById('btnSubmit');

// Escuchar el evento de envío del formulario
personalForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Detener la recarga de página por defecto

    // 1. Deshabilitar el botón y mostrar estado de carga para look Premium
    btnSubmit.disabled = true;
    btnSubmit.textContent = "Procesando Registro...";
    responseMessage.className = "hidden"; // Ocultar mensajes previos

    // 2. Capturar los valores ingresados por el usuario
    const fullName = document.getElementById('fullName').value;
    const age = document.getElementById('age').value;
    const dni = document.getElementById('dni').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    // Capturar los IDs seleccionados que actúan como Llaves Foráneas (FK)
    const maritalStatusId = document.getElementById('maritalStatusSelect').value;
    const genderId = document.getElementById('genderSelect').value;

    try {
        // 3. Petición Asíncrona a Supabase para insertar en la tabla principal
        // Los nombres de las propiedades deben ser EXACTAMENTE iguales a las columnas de tu tabla SQL
        const { data, error } = await _supabase
            .from('personas') 
            .insert([
                {
                    nombre_completo: fullName,
                    edad: parseInt(age),
                    dni: dni,
                    correo: email,
                    telefono: phone,
                    id_estado_civil: parseInt(maritalStatusId), // Envía el ID numérico
                    id_genero: parseInt(genderId)               // Envía el ID numérico
                }
            ]);

        // Si Supabase devuelve un error, lo lanzamos al bloque catch
        if (error) throw error;

        // 4. ÉXITO: Mostrar la notificación Pro en pantalla
        responseMessage.textContent = "¡Registro almacenado con éxito en el ecosistema cloud!";
        responseMessage.className = "success";
        
        // Limpiar campos del formulario
        personalForm.reset();

    } catch (error) {
        // 5. ERROR: Manejar fallos de red, DNI duplicado, etc.
        console.error("Error en base de datos:", error);
        responseMessage.textContent = `Fallo del sistema: ${error.message || 'No se pudo conectar'}`;
        responseMessage.className = "error";

    } finally {
        // 6. Restablecer el botón a su estado original
        btnSubmit.disabled = false;
        btnSubmit.textContent = "Guardar Registro";
    }
});