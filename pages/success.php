<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="../assest/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
    <title>Datos Enviados</title>
</head>
<body>
    
    
    <main>
       <section class="section-success">
         <div class="container_success">
            <div class="logo-success">
                <img src="../assest/img/logo.png">
            </div>
            <?php
                if (isset($_GET["nombre"])) {
                    $nombre = $_GET["nombre"];
                    echo '   <div class="success">
                                <h2>' . $nombre . ', Tus Datos han sido registrado con exito</h2>
                                <h4>Nos pondremos en contacto lo mas pronto posible</h4>
                                <a href="../index.html"><button type="button">Volver</button></a>
                             </div>';

                    echo'
                        <div class="success-img">
                        <img src="../assest/img/success.png" alt="gente feliz">
                        </div>
                    ';
                    
                } else {
                    echo '<div class="success">
                    <h2> !Ha Ocurrido un problema¡</h2>
                    <h4>Nos pondremos en contacto lo mas pronto posible</h4>
                    <a href="../index.html"><button type="button">Volver</button></a>
                 </div>';

                 echo'
                 <div class="success-img">
                 <img src="../assest/img/faild.png" alt="gente feliz">
                 </div>
             ';
        
                }
            ?>
         
         </div>
       </section>

     
    </main>
    
    <script src="js/script.js"></script>
</body>
</html>