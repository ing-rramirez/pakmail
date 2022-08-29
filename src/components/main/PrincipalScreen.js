import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router';
import { InicioScreen } from './InicioScreen';
import { startLogout } from '../../actions/auth';
import { useSelector, useDispatch } from 'react-redux';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { LogScreen } from './LogScreen';
import { UsuarioScreen } from './UsuarioScreen';
export const PrincipalScreen = () => {
    const { actualPage } = useParams()
    const dispatch = useDispatch();
    const handleLogout = () => {
        dispatch(startLogout())
    }
    const history = useHistory()
    const user = useSelector(state => state.auth);
    const [page, setPage] = useState(actualPage == ':actualPage' ? 'inicio' : actualPage)
    const handleChangeOfRoute = (route) => {
        setPage(route)
        history.push('/' + route)
    }
    
    return (
        <>
            <Navbar expand="lg" bg="dark" variant="dark">
                <Container>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Brand onClick={() => handleChangeOfRoute('inicio')} href="#">
                        <span className="text-light">Inicio</span>
                    </Navbar.Brand>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav>
                            <Nav.Link onClick={() => handleChangeOfRoute('log')}>
                                <span className="text-light">Log <i className="fas fa-clipboard-list"></i></span>
                            </Nav.Link>
                        </Nav>
                        <Nav>
                            <Nav.Link onClick={() => handleChangeOfRoute('user')}>
                                <span className="text-light">Usuarios <i className="fas fa-users"></i></span>
                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                    <Navbar.Collapse className="justify-content-end">
                        <Nav>
                            <Nav.Link onClick={handleLogout}>
                                <span className="text-light">Salir </span>
                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            {
                (page == 'inicio') &&
                <InicioScreen />
            }
            {
                (page == 'log') &&
                <LogScreen />
            }
            {
                (page == 'user') &&
                <UsuarioScreen />
            }
        </>
    )
}
