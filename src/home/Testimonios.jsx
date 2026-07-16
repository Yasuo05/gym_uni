import React from 'react'
import './css/Testimonios.css'

function Testimonios() {
    return (
        <section id='testimonios' className='antipadded1'>
            <div className='container'>
                <h2>Testimonios</h2>
                <div className='row'>
                    <div className='col-md-4'>
                        <div className='testimonial'>
                            <p>"Desde que me uní a FitLife Gym, he visto una gran mejora en mi salud y bienestar. Los entrenadores son increíbles y siempre están ahí para motivarme."</p>
                            <p><strong>- Juan Pérez</strong></p>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='testimonial'>
                            <p>"Las clases de yoga en FitLife Gym han sido transformadoras. El ambiente es muy acogedor y he conocido a personas maravillosas."</p>
                            <p><strong>- Ana García</strong></p>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='testimonial'>
                            <p>"Las instalaciones de FitLife Gym son de primera categoría. Disfruto cada entrenamiento y siempre salgo sintiéndome mejor."</p>
                            <p><strong>- Carlos López</strong></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>


    )
}

export default Testimonios