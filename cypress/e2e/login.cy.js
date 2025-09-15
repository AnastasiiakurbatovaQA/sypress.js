describe('Проверка авторизации', function () {

   it('Верный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#mail').type('german@dolnikov.ru'); //Ввели правильный логин
        cy.get('#pass').type('qa_one_love1'); //Ввели правильный пароль
        cy.get('#loginButton').click(); //Нажать войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю,что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); //Есть текст и он виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден для пользователя 

    })
})
   it('Забыли пароль', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#forgotEmailButton').click(); //Нажали на кнопку забыли пароль
        cy.get('#mailForgot').type('german@dolnikov.ru'); //Ввести логин
        cy.get('#restoreEmailButton').click(); //Нажать отправить код
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //Есть надпись и она видна пользователям 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден для пользователя 
     })

    it('Неверный пароль', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#mail').type('german@dolnikov.ru'); //Ввели правильный логин
        cy.get('#pass').type('qa_one_love2'); //Ввели неправильный пароль
        cy.get('#loginButton').click(); //Нажать войти
        cy.get('#messageHeader').contains('Такого логина или пароля нет');//Есть надпись и она видна пользователям 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден для пользователя 
    })
it('Негативный кейс валидации', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#mail').type('germandolnikov.ru'); //Ввели неправильный логин
        cy.get('#pass').type('qa_one_love1'); //Ввели правильный пароль
        cy.get('#loginButton').click(); //Нажать войти
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');//Есть надпись и она видна пользователям 
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден для пользователя 
    })
it('Приведение к строычным буквам', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#mail').type('GerMan@Dolnikov.ru'); //Ввели строчные и заклавные буква
        cy.get('#pass').type('qa_one_love1'); //Ввели правильный пароль
        cy.get('#loginButton').click(); //Нажать войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю,что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); //Есть текст и он виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Есть крестик и он виден для пользователя 

    })


