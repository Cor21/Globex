<?php
  
function conexion() {
    $servername = "localhost";
    $database = "globex";
    $username = "root";
    $password = "";
    $mysqli_conexion = new mysqli($servername, $username, $password, $database);
    if ($mysqli_conexion->connect_errno) {
      echo "Error de conexión con la base de datos: " . $mysqli_conexion->connect_errno;
      exit;
    }
    return $mysqli_conexion;
  }




?>