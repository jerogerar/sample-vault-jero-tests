/**
 * Test: POST /api/auth/login
 */
 testUtils.createTestButton("Test Login Correcto (Pepe y 12345)", async (btn) => {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: '12345' }) // Usamos pepe hardcodeado
    });
    
    const data = await response.json();
    testUtils.log(data);

    if (response.ok) {
        testUtils.setSuccess(btn);
    }
});

testUtils.createTestButton("Test Login - Password Incorrecto (Pepe y 123)", async (btn) => {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: '123' }) // Usamos pepe hardcodeado
    });
    
    const data = await response.json();
    testUtils.log(data);

    if (response.status === 401) {
        testUtils.setSuccess(btn);
    }
});

testUtils.createTestButton("Test Login - Usuario Incorrecto (Juan y 12345)", async (btn) => {

    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: '123' }) // Usamos pepe hardcodeado
    });
    
    const data = await response.json();
    testUtils.log(data);

    if (response.status === 401) {
        testUtils.setSuccess(btn);
    }
});

testUtils.createTestButton("Test Registro - Usuario Nuevo (Jero y 777)", async (btn) => {
    const tiempoActual = Date.now();
    const UsernameDinamico = "jero_" + tiempoActual;

    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: UsernameDinamico, password: '777' }) // Usamos jero hardcodeado
    });
    
    const data = await response.json();
    testUtils.log(data);

    if (response.status === 201) {
        testUtils.setSuccess(btn);
    }
});



testUtils.createTestButton("Test Seguridad - Productor accediendo a Admin", async (btn) => {        
    // Primero hacemos login con el usuario productor
    const loginResponse = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username : 'pepe', password: '12345' }) // Usamos pepe hardcodeado
    });
    
    const loginData = await loginResponse.json();
    const tokenDePepe = loginData.token;
    const adminResponse = await fetch('/api/admin/users', {
        method: 'GET',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${tokenDePepe}` 
        }
    });
    const data = await adminResponse.json();
    testUtils.log(loginData);

    if (adminResponse.status === 403) {
        testUtils.setSuccess(btn);
    }

});