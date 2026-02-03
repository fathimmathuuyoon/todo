import React, { Component } from "react";

// importing all of these classes from reactstrap module
import {
  Button,
  Modal,
  Form
} from "react-bootstrap";

// build a class base component
class CustomModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeItem: this.props.activeItem
    };
  }
  // componentDidUpdate(prevProps) {
  //   if (prevProps.activeItem !== this.props.activeItem) {
  //     this.setState({ activeItem: this.props.activeItem });
  //   }
  // }
  
  // changes handler to check if a checkbox is checked or not
  handleChange = e => {
    let { name, value } = e.target;
    if (e.target.type === "checkbox") {
      value = e.target.checked;
    }
    const activeItem = { ...this.state.activeItem, [name]: value };
    this.setState({ activeItem });
  };

  // rendering modal in the custommodal class received toggle and on save as props,
  render() {
    const { toggle, onSave } = this.props;
    return (
      <Modal show={true} onHide={toggle}>
        <Modal.Header closeButton>
          <Modal.Title>Task Item</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={this.state.activeItem.title}
                onChange={this.handleChange}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                name="description"
                value={this.state.activeItem.description}
                onChange={this.handleChange}
              />
            </Form.Group>

            <Form.Check
              type="checkbox"
              label="Completed"
              name="completed"
              checked={this.state.activeItem.completed}
              onChange={this.handleChange}
            />
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="success" onClick={() => onSave(this.state.activeItem)}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    );
  }
}
export default CustomModal