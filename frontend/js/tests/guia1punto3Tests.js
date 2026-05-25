 async function okLogin()
 {
    // 1. Login como productor (pepe) para obtener un token válido
     const response = await fetch('/api/auth/login', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ username: 'pepe', password: '12345' }) // Usamos pepe hardcodeado
     });
     const data = await response.json();
     // Guardamos el token para tests de samples
     localStorage.setItem('test_token', data.token);
 }

testUtils.createTestButton("Ej093 - Test Eliminar Sample Dinamico", async (btn) => {

    // 1. Asegurar y guardar una sesión válida   
    await okLogin();
    const token = localStorage.getItem('test_token');

    // 2. Obtener lista de samples para encontrar un ID real
    const listResponse = await fetch('/api/samples/my-samples', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const samples = await listResponse.json();
    if (!samples || samples.length === 0) {
        testUtils.log({message: "No se encontraron samples para eliminar. Asegúrate de tener al menos uno."}),true;
        return;
    }

    const targetId = samples[0].id; // Tomamos el ID del primer sample
    testUtils.log({info: `Intentando eliminar el sample con ID: ${targetId}`});

    // 3. Realizar la petición de eliminación
    const response = await fetch(`/api/samples/${targetId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const data = await response.json();
    testUtils.log(data);

    if (response.ok) {
        testUtils.setSuccess(btn);
    }
});