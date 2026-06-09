import { useState } from 'react';
import axios from 'axios';
import { Form, FormGroup, Label, Input, Button } from 'reactstrap';

const initialForm = {
  fullName: '',
  email: '',
  departman: '',
  title: '',
  gorevTanimlari: '',
};
export default function FormContainer(props) {
  const { addUser } = props;
  const [formData, setFormData] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    axios
      .post('https://reqres.in/api/users', formData)
      .then((res) => {
        addUser(res.data);
        setFormData(initialForm);
      })
      .catch((err) => console.warn(err));
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label for="fullName">Ad Soyad:</Label>
        <Input
          id="fullName"
          name="fullName"
          placeholder="Çalışanın tam adı ve soyadı"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
        />
      </FormGroup>
      <FormGroup>
        <Label for="email">Email</Label>
        <Input
          id="email"
          name="email"
          placeholder="Kurumsal email adresi"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
      </FormGroup>
      <FormGroup>
        <Label for="departman">Departman</Label>
        <Input
          id="departman"
          name="departman"
          placeholder="Çalıştığı departman"
          type="text"
          value={formData.departman}
          onChange={handleChange}
        />
      </FormGroup>
      <FormGroup>
        <Label for="title">Ünvan</Label>
        <Input
          id="title"
          name="title"
          placeholder="Çalışanın ünvanı"
          type="text"
          value={formData.title}
          onChange={handleChange}
        />
      </FormGroup>

      <FormGroup>
        <Label for="gorevTanimlari">Takım içi Görevleri:</Label>
        <Input
          id="gorevTanimlari"
          name="gorevTanimlari"
          type="textarea"
          rows="8"
          placeholder="Çalışanın takım içerisindeki görev listesi"
          value={formData.gorevTanimlari}
          onChange={handleChange}
        />
      </FormGroup>

      <Button>Kaydet</Button>
    </Form>
  );
}
