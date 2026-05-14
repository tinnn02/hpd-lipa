import { useEffect, useState } from "react"
import ProjektiService from "../../services/projekti/ProjektiService"
import ZborService from "../../services/pjevackiAnsambli/ZborService"
import { Button, Row, Col } from "react-bootstrap"
import { GrValidate } from "react-icons/gr"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function ProjektiPregled(){
    const navigate = useNavigate()
    const [projekti, setProjekti] = useState([])
    const [zborovi, setZborovi] = useState([])

    useEffect(()=>{
        ucitajProjekte()
        ZborService.get().then((odgovor)=>{ setZborovi(odgovor.data) })
    },[])

    async function ucitajProjekte() {
        await ProjektiService.get().then((odgovor)=>{ setProjekti(odgovor.data) })
    }

    async function obrisi(sifra) {
        if(!confirm('Sigurno obrisati projekt?')) return
        await ProjektiService.obrisi(sifra)
        ucitajProjekte()
    }

    function nazivZbora(zborSifra) {
        const zbor = zborovi.find(z => z.sifra === zborSifra)
        return zbor ? zbor.naziv : '-'
    }

    return(
        <>
        <Link to={RouteNames.PROJEKTI_NOVI} className="btn btn-success w-100 my-3">
            Dodaj novi projekt
        </Link>
        <div className="hpd-pozadina">
            <Row>
                {projekti && projekti.map((projekt)=>(
                    <Col md={6} key={projekt.sifra}>
                        <div className="hpd-kartica">
                            <div className="hpd-kartica-godina">{projekt.godina}. — {projekt.grad}</div>
                            <div style={{fontWeight: 'bold', marginBottom: '0.3rem'}}>{projekt.naziv}</div>
                            <div className="hpd-kartica-tekst">{projekt.opis}</div>
                            <div className="hpd-kartica-tekst" style={{marginTop: '0.4rem', color: '#888'}}>
                                Organizator: {projekt.organizator}
                            </div>
                            <div className="hpd-kartica-tekst" style={{marginTop: '0.2rem', color: '#888'}}>
                                Zbor: {nazivZbora(projekt.zborSifra)}
                            </div>
                            <div style={{marginTop: '0.8rem', display: 'flex', gap: '8px'}}>
                                <Button size="sm" onClick={()=>{navigate(`/projekti/${projekt.sifra}`)}}>
                                    Promjeni
                                </Button>
                                <Button size="sm" variant="danger" onClick={()=>{obrisi(projekt.sifra)}}>
                                    Obriši
                                </Button>
                                <GrValidate size={20} color={projekt.aktivan ? 'green' : 'red'} style={{marginLeft: 'auto', alignSelf: 'center'}} />
                            </div>
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
        </>
    )
}
