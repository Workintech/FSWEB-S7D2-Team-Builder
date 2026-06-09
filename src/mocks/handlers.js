import { http, HttpResponse } from 'msw';

export const handlers = [
  http.post('https://reqres.in/api/users', async ({ request }) => {
    const data = await request.json();
    const user = {
      fullName: data.fullName,
      email: data.email,
      departman: data.departman,
      gorevTanimlari: data.gorevTanimlari,
      title: data.title,
      id: Math.floor(Math.random() * 20000),
      createdAt: new Date(),
    };
    console.log(user);
    return HttpResponse.json(user);
  }),
];
