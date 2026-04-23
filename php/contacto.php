<?php
include('conexion/conen.php');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $mysqli_conexion = conexion();

    $nombre = $mysqli_conexion->real_escape_string($_POST["name"]);
    $correo = $mysqli_conexion->real_escape_string($_POST["email"]);
    $telefono = $mysqli_conexion->real_escape_string($_POST["telephone"]);
    $motivo = $mysqli_conexion->real_escape_string($_POST["subject"]);
    $mensaje = $mysqli_conexion->real_escape_string($_POST["message"]);

    // Insertar datos en la tabla
    $insert_sql = "INSERT INTO datos_contacto (nombre, correo, telefono, motivo, mensaje) VALUES ('$nombre', '$correo', '$telefono', '$motivo', '$mensaje')";

    if ($mysqli_conexion->query($insert_sql) === TRUE) {
        header('Location: ../pages/exito.html');
        exit;
    } else {
        echo "Error al insertar datos: " . $mysqli_conexion->error;
    }

    $mysqli_conexion->close();
}


?>