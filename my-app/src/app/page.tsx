"use client";

import {
  Container,
  Navbar,
  Nav,
  Row,
  Col,
  Image
} from "react-bootstrap";

import {
  Facebook,
  Twitter,
  Instagram,
} from "react-bootstrap-icons";


const TopMenu = () => (
  <Navbar expand="lg" variant="light" id="topMenu">
    <Container className="bottomMenu text-white" >
       <Navbar.Brand href="#">
          <Image
            src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/murphyshawaiilogo.png"
            alt="murhpysLogo"
            width={250}
            height={120}
          />
        </Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto flex-row flex-lg-row justify-conten-center text-left">
          <Nav.Link className="p-3 text-white nav-link">Home</Nav.Link>
          <Nav.Link className="p-3 text-white">About Us</Nav.Link>
          <Nav.Link className="p-3 text-white">St. Patricks Day</Nav.Link>
          <Nav.Link className="p-3 text-white">To Go Ordering</Nav.Link>
          <Nav.Link className="py-3 px-2 text-white"><Instagram /></Nav.Link>
          <Nav.Link className="py-3 px-2 text-white"><Facebook /></Nav.Link>
          <Nav.Link className="py-3 px-2 text-white"><Twitter /></Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

const Middle = () => (
  <Row className="d-flex align-items-center justify-content-center text-center" id="centerText">
    <h1 className ="px-5"><b>Now Accepting Reservations For St. Patrick&apos;s Day<br />
    Please call 808-531-0422 for reservations<br />
    St. Patrick&apos;s Day To-Go Orders can be ordered on our website menu</b></h1>
  </Row>
);

const Footer = () => (
  <Container id="bottomMenu" fluid>
  <Container className = "px-7 pt-3 mx-10" id="bottomMenu">
    <Row className="justify-content-between ">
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