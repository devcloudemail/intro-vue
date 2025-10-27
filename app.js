const {createApp, ref}= Vue;

const app = createApp({
    template: `
        <h1>{{message}}</h1>
        <p>{{author}}</p>
    `,
    setup(){
        const message = ref("I'm Batman");
        const author = ref("I'm Bruce Wayne");

        setTimeout(()=>{
            message.value = 'Soy Goku';
            console.log('Ejecutado');
            author.value = 'Soy Bruce Wayne';
            console.log('Ejecutado');
        }, 1000);

        return{
            message, author,
        }
    }
});

app.mount('#myApp');