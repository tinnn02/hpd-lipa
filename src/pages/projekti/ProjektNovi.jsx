import { useEffect, useState } from "react"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import ProjektiService from "../../services/projekti/ProjektiService"
import ZborService from "../../services/pjevackiAnsambli/ZborService"

export default function ProjektNovi(){
    const navigate = useNavigate()
    const [zborovi, setZborovi] = useState([])
    const [aktivan, setAktivan] = useState(true)

    useEffect(()=>{
        ZborService.get().then((odgovor)=>{ setZborovi(odgovor.data) })
    },[])

    async function dodaj(projekt){
        await ProjektiService.dodaj(projekt).then(()=>{ navigate(RouteNames.PROJEKTI) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        dodaj({
            naziv: p.get('naziv'),
            godina: parseInt(p.get('godina')),
            grad: p.get('grad'),
            organizator: p.get('organizator'),
            opis: p.get('opis'),
            zborSifra: parseInt(p.get('zborSifra')),
            aktivan: aktivan
        })
    }

    return (
        <>
            <h3>Unos novog projekta</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv projekta</Form.Label>
                    <Form.Control type="text" name="naziv" required />
                </Form.Group>
                <Form.Group controlId="godina">
                    <Form.Label>Godina</Form.Label>
                    <Form.Control type="number" name="godina" min="1876" max="2030" />
                </Form.Group>
                <Form.Group controlId="grad">
                    <Form.Label>Grad</Form.Label>
                    <Form.Control type="text" name="grad" />
                </Form.Group>
                <Form.Group controlId="organizator">
                    <Form.Label>Organizator</Form.Label>
                    <Form.Control type="text" name="organizator" />
                </Form.Group>
                <Form.Group controlId="opis">
                    <Form.Label>Opis</Form.Label>
                    <Form.Control as="textarea" rows={3} name="opis" />
                </Form.Group>
                <Form.Group controlId="zborSifra">
                    <Form.Label>Zbor</Form.Label>
                    <Form.Select name="zborSifra">
                        {zborovi.map((z)=>(
                            <option key={z.sifra} value={z.sifra}>{z.naziv}</option>
                        ))}
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="aktivan">
                    <Form.Check label="Aktivan" name="aktivan" checked={aktivan} onChange={(e)=>setAktivan(e.target.checked)} />
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.PROJEKTI} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Dodaj projekt</Button></Col>
                </Row>
            </Form>
        </>
    )
}
