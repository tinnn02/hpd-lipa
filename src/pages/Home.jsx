import { IME_APLIKACIJE } from "../constants";
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

export default function Home() {
    return (
        <>
            <p className="lead m-5 text-center">Dobrodošli na {IME_APLIKACIJE}</p>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
                <div style={{maxWidth: '250px'}}>
                    <DotLottieReact
                        src="/AISpark_InteractiveAssistant.lottie"
                        loop
                        autoplay
                    />
                </div>
                <div>
                    <img
                        src="/hpd-logo.png"
                        alt="HPD Lipa logo"
                        style={{width: '180px', borderRadius: '50%'}}
                    />
                </div>
            </div>
        </>
    )
}
