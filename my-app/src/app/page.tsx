"use client";
import styles from "./style.module.css";
import 'bootstraps/dist/css/boostrap.min.css'

import {
  Container,
  Navbar,
  Nav,
  Row,
  Col,
} from "react-bootstrap";

import {
  Facebook,
  Twitter,
  Instagram,
} from "react-bootstrap-icons";




const TopMenu = () => (
  <Navbar bg="light" expand="lg">
    <Container>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav end">
        <Nav className="me-auto align-items-center">
          <Nav.Link className="p-1">Home</Nav.Link>
          <Nav.Link className="p-1">About Us</Nav.Link>
          <Nav.Link className="p-1">St. Patricks Day</Nav.Link>
          <Nav.Link className="p-1">To Go Ordering</Nav.Link>
          <Nav.Link className="p-1"><Instagram /></Nav.Link>
          <Nav.Link className="p-1"><Facebook /></Nav.Link>
          <Nav.Link className="p-1"><Twitter /></Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

const Middle = () => (
  <Row className="d-flex align-items-center justify-content-center text-center" id="centerText">
    <h1>Now Accepting Reservations For St. Patrick&apos;s Day</h1>
    <h1>Please call 808-531-0422 for reservations</h1>
    <h1>St. Patrick&apos;s Day To-Go Orders can be ordered on our website menu</h1>
  </Row>
);

const Footer = () => (
  <Container className={styles.footer} id="bottomMenu">
    <Row>
      <Col>
        Lunch <hr />
        Monday - Friday: 11:00am - 2:30pm<br />
        Saturday-Sunday: Not open
      </Col>

      <Col>
        Bar <hr />
        Monday - Friday: from 11:00am to closing<br />
        Saturday-Sunday: Not open
      </Col>

      <Col>
        Dinner <hr />
        Monday - Friday: 5:00pm - 9:00pm<br />
        Saturday-Sunday: Not open
      </Col>
    </Row>
  </Container>
);

export default function Home() {
  return (
    <main>
      <TopMenu />
        <Middle />
        <Footer />
    </main>
  );
}