<?php

include('conexion/conen.php');

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nombre = validarEntrada($_POST["nombre"]);
    $celular = validarEntrada($_POST["tel"]);

    $conn = conexion();

    // Sentencia preparada para insertar datos
    $sql = "INSERT INTO clientes (Nombre, Numero) VALUES (?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("si", $nombre, $celular);
    
    if ($stmt->execute()) {

        header("Location: ../pages/success.php?nombre=" . urlencode($nombre));
        
    } else {
        $mensaje = "Error: " . $stmt->error;
    }
    
    exit();

    $stmt->close();
    $conn->close();
}

function validarEntrada($dato) {
    // Aplicar filtrado y validación si es necesario
    $dato = trim($dato);
    $dato = stripslashes($dato);
    $dato = htmlspecialchars($dato);
    return $dato;
}
