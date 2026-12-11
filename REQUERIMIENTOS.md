# Requerimientos de PrestamosWeb

## Requerimientos funcionales

- RF01. El sistema debe mostrar una ventana de inicio de sesión.
- RF02. El usuario debe ingresar las credenciales Admin1 y Empresa1 para acceder.
- RF03. Si las credenciales son incorrectas, el sistema debe mostrar el mensaje "Usuario o contraseña incorrectos".
- RF04. Al iniciar sesión correctamente, el sistema debe abrir la ventana principal.
- RF05. La ventana principal debe presentar el nombre PrestamosWeb y tres pestañas: Quiénes somos, Solicitud de préstamo y Cerrar sesión.
- RF06. La pestaña Quiénes somos debe mostrar la misión y la visión de la empresa.
- RF07. La pestaña Quiénes somos debe abrir el video corporativo en una pestaña nueva.
- RF08. La pestaña Solicitud de préstamo debe solicitar primer nombre, fecha de nacimiento, profesión y tres salarios.
- RF09. El sistema debe impedir el guardado cuando exista algún campo vacío.
- RF10. El sistema debe aceptar únicamente salarios numéricos mayores que cero.
- RF11. El sistema debe calcular el promedio de los tres salarios.
- RF12. El sistema debe aprobar la solicitud cuando el promedio sea mayor que 3000000.
- RF13. El sistema debe rechazar la solicitud cuando el promedio sea menor o igual que 3000000.
- RF14. El sistema debe guardar cada solicitud en vectores separados para nombres, fechas de nacimiento, profesiones y salarios.
- RF15. La lista de clientes debe mostrar el nombre, profesión, promedio en pesos colombianos y resultado.
- RF16. Después de guardar, el formulario debe quedar limpio.
- RF17. La opción Cerrar sesión debe volver al inicio de sesión y limpiar usuario y contraseña.

## Requerimientos no funcionales

- RNF01. La aplicación debe usar HTML, CSS y JavaScript puro sin frameworks de interfaz.
- RNF02. El servidor debe usar Node.js con Express en CommonJS.
- RNF03. El servidor debe servir exclusivamente los archivos de la carpeta public en http://localhost:3000.
- RNF04. El código debe ser simple, limpio y sin comentarios.
- RNF05. Las pruebas deben ejecutarse en Chromium, Firefox y WebKit.
- RNF06. Las pruebas deben usar slowMo de 1000 milisegundos.
- RNF07. La aplicación debe ser adaptable a dispositivos móviles.

## Requerimientos de dominio

- RD01. Los salarios se deben registrar en pesos colombianos.
- RD02. El promedio de los tres salarios determina el resultado de la solicitud.
- RD03. El límite de aprobación es estrictamente mayor que 3000000 pesos colombianos.
- RD04. Los datos registrados deben mantenerse durante la sesión activa del navegador.
- RD05. Una solicitud aprobada debe mostrar el mensaje "Préstamo aprobado".
- RD06. Una solicitud rechazada debe mostrar el mensaje "Préstamo rechazado".

## Requerimientos de interfaz

- RI01. La interfaz debe usar una paleta sobria acorde con una empresa financiera.
- RI02. La información debe organizarse con tarjetas, buen espaciado y jerarquía visual clara.
- RI03. Los mensajes de error deben ser visibles y comprensibles.
- RI04. Las vistas deben mostrarse y ocultarse mediante la clase oculto.
- RI05. La interfaz no debe depender de imágenes externas.
- RI06. Los controles deben ser legibles y fáciles de usar en computador y celular.
