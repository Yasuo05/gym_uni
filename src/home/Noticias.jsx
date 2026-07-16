/* rfce */
import ejer1 from "./../assets/images/Noticias/ejercicio1.jpg"
import ejer2 from "./../assets/images/Noticias/ejercicio2.jpg"
import ejer3 from "./../assets/images/Noticias/ejercicio3.jpg"
import ejer4 from "./../assets/images/Noticias/ejercicio4.jpg"
import './css/Noticias.css'


function Noticias() {
    return (
        <section className="blog antipadded">
            <div className="container">
                <h2>Noticias</h2>
                <div className="row">
                    <article className="col-lg-6 col-md-12 opa">
                        <img src={ejer1} className="d-block w-100 h-50" alt="..." />
                        <h3>Nuevo Programa de Entrenamiento</h3>
                        <p>Estamos emocionados de anunciar nuestro nuevo programa de entrenamiento diseñado para ayudarte a alcanzar tus metas de fitness de manera más efectiva. Este programa incluye sesiones de alta intensidad, entrenamiento de fuerza y clases de yoga.</p>
                        <p>Ven y únete a nosotros para experimentar un cambio real en tu salud y bienestar. Nuestro equipo de entrenadores certificados está aquí para guiarte en cada paso del camino.</p>
                    </article>
                    <article className="col-lg-6 col-md-12 opa">
                        <img src={ejer2} className="d-block w-100 h-50" alt="..." />
                        <h3>Ampliación del Horario del Gimnasio</h3>
                        <p>Nos complace informar que hemos ampliado nuestro horario de apertura para adaptarnos mejor a tu rutina diaria. Ahora estamos abiertos desde las 5:00 AM hasta las 11:00 PM de lunes a viernes.</p>
                        <p>Los fines de semana también hemos extendido nuestro horario, abriendo desde las 6:00 AM hasta las 10:00 PM. Ven y disfruta de nuestras instalaciones cuando mejor te convenga.</p>
                    </article>
                    <article className="col-lg-6 col-md-12 opa">
                        <img src={ejer3} className="d-block w-100 h-50" alt="..." />
                        <h3>Nuevas Clases de Nutrición</h3>
                        <p>Incorporamos nuevas clases de nutrición para complementar tu régimen de entrenamiento. Estas clases están diseñadas para proporcionarte el conocimiento necesario sobre una alimentación balanceada y cómo mantener una dieta saludable.</p>
                        <p>Inscríbete hoy mismo y aprende de nuestros expertos en nutrición cómo mejorar tus hábitos alimenticios para obtener los mejores resultados en tu entrenamiento.</p>
                    </article>
                    <article className="col-lg-6 col-md-12 opa">
                        <img src={ejer4} className="d-block w-100 h-50" alt="..." />
                        <h3>Evento de Fitness al Aire Libre</h3>
                        <p>Únete a nosotros para nuestro próximo evento de fitness al aire libre. Será una gran oportunidad para ejercitarte en un entorno diferente y disfrutar del aire fresco. Habrá actividades para todas las edades y niveles de fitness.</p>
                        <p>No te pierdas esta experiencia única. Mantente en forma y conoce a otras personas que comparten tu pasión por el fitness.</p>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Noticias