import React from "react";
import { Link } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { FaApple } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

function ScreenshotGallery({ screens, title, imgPath }) {
  const { language } = useLanguage();
  const [active, setActive] = React.useState(null);
  const id = language === "id";
  const previews = screens.length > 4 ? screens.slice(0, 3) : screens;
  const screen = (item) => item.src ? (
    <img className="gallery-screen" src={item.src} loading="lazy" alt={item[language]} />
  ) : (
    <span className="pos-screen">
      <img src={imgPath} loading="lazy" alt={item[language]} style={{ left: `-${item.left / 29 * 100}%` }} />
    </span>
  );
  return (
    <>
      <div className="pos-strip">
        {previews.map((item, index) => (
          <button key={item.en} type="button" onClick={() => setActive(index)}
            aria-label={`${id ? "Perbesar" : "Enlarge"}: ${item[language]}`}>
            {screen(item)}
          </button>
        ))}
      </div>
      {screens.length > previews.length && (
        <button className="gallery-open" type="button" onClick={() => setActive(0)}>
          {id ? `Lihat semua ${screens.length} gambar` : `View all ${screens.length} screenshots`}
        </button>
      )}
      <Modal show={active !== null} onHide={() => setActive(null)} centered aria-label={title}
        size={screens.length === 1 ? "lg" : undefined}>
        <Modal.Header closeButton>
          <Modal.Title className="fs-5">{title}</Modal.Title>
        </Modal.Header>
        {active !== null && (
          <Modal.Body className="pos-viewer">
            {screen(screens[active])}
            <p aria-live="polite">
              {screens.length > 1 && `${active + 1} / ${screens.length} · `}
              {screens[active][language]}
            </p>
            {screens.length > 1 && (
              <div className="d-flex justify-content-center gap-2">
                <Button onClick={() => setActive((active + screens.length - 1) % screens.length)}>
                  {id ? "Sebelumnya" : "Previous"}
                </Button>
                <Button onClick={() => setActive((active + 1) % screens.length)}>
                  {id ? "Berikutnya" : "Next"}
                </Button>
              </div>
            )}
          </Modal.Body>
        )}
      </Modal>
    </>
  );
}

function ProjectCards(props) {
  const { t, language } = useLanguage();
  const projectInitials = props.title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <Card className="project-card-view">
      {props.screens ? (
        <ScreenshotGallery screens={props.screens} title={props.title} imgPath={props.imgPath} />
      ) : props.imgPath ? (
        <Card.Img variant="top" src={props.imgPath} alt={`${props.title} preview`} />
      ) : (
        <div className={`project-cover project-cover-${props.coverTone || "navy"}`}>
          <span>{props.sourceLabel || t("projects.eyebrow")}</span>
          <strong>{projectInitials}</strong>
          <small>{props.tech}</small>
        </div>
      )}
      <Card.Body>
        <span className="project-eyebrow">
          {props.sourceLabel || t("projects.eyebrow")}
        </span>
        <Card.Title>{props.title}</Card.Title>
        {props.tech && <div className="project-tech">{props.tech}</div>}
        <Card.Text style={{ textAlign: "justify" }}>
          {props.description}
        </Card.Text>
        <div className="project-links">
          {props.slug && <Link className="btn btn-primary" to={"/project/"+props.slug}>
            {language === "id" ? "Studi kasus" : "Case study"} ↗
          </Link>}
          {props.ghLink && (
            <Button variant="primary" href={props.ghLink} target="_blank" rel="noreferrer">
              <BsGithub /> &nbsp;
              {props.ghLabel || (props.isBlog ? "Blog" : t("projects.source"))}
            </Button>
          )}
          {props.secondaryGhLink && (
            <Button
              variant="primary"
              href={props.secondaryGhLink}
              target="_blank"
              rel="noreferrer"
            >
              <BsGithub /> &nbsp;
              {props.secondaryGhLabel || t("projects.source")}
            </Button>
          )}
        {"\n"}
        {"\n"}

        {/* If the component contains Demo link and if it's not a Blog then, it will render the below component  */}

        {!props.isBlog && props.demoLink && (
          <Button
            variant="primary"
            href={props.demoLink}
            target="_blank"
            rel="noreferrer"
            style={{ marginLeft: "10px" }}
          >
            <CgWebsite /> &nbsp;
            {props.demoLabel || t("projects.demo")}
          </Button>
        )}
        {!props.isBlog && props.iosLink && (
          <Button
            variant="primary"
            href={props.iosLink}
            target="_blank"
            rel="noreferrer"
            style={{ marginLeft: "10px" }}
          >
            <FaApple /> &nbsp;
            iOS
          </Button>
        )}
        </div>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
