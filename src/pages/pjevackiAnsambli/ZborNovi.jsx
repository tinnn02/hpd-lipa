import { useState } from "react"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import ZborService from "../../services/pjevackiAnsambli/ZborService"

export default function ZborNovi(){
    const navigate = useNavigate()
    const [aktivan, setAktivan] = useState(false)

    async function dodaj(zbor){
        await ZborService.dodaj(zbor).then(()=>{ navigate(RouteNames.ZBOROVI) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        dodaj({
            naziv: p.get('naziv'),
            datumOsnivanja: p.get('datumOsnivanja'),
            dirigentica: p.get('dirigentica'),
            kodirigentica: p.get('kodirigentica'),
            glasovi: p.get('glasovi'),
            aktivan: aktivan
        })
    }

    return (
        <>
            <h3>Unos novog zbora</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv zbora</Form.Label>
                    <Form.Control type="text" name="naziv" required />
                </Form.Group>
                <Form.Group controlId="datumOsnivanja">
                    <Form.Label>Datum osnivanja</Form.Label>
                    <Form.Control type="date" name="datumOsnivanja" />
                </Form.Group>
                <Form.Group controlId="dirigentica">
                    <Form.Label>Dirigentica</Form.Label>
                    <Form.Control type="text" name="dirigentica" />
                </Form.Group>
                <Form.Group controlId="kodirigentica">
                    <Form.Label>Kodirigentica</Form.Label>
                    <Form.Control type="text" name="kodirigentica" />
                </Form.Group>
                <Form.Group controlId="glasovi">
                    <Form.Label>Glasovi</Form.Label>
                    <Form.Control type="text" name="glasovi" placeholder="npr. Soprani, Alti, Tenori" />
                </Form.Group>
                <Form.Group controlId="aktivan">
                    <Form.Check label="Aktivan" name="aktivan" checked={aktivan} onChange={(e)=>setAktivan(e.target.checked)} />
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.ZBOROVI} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Dodaj zbor</Button></Col>
                </Row>
            </Form>
        </>
    )
}
