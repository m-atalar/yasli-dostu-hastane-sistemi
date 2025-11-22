describe('Promotional Video Flow', () => {
    it('Records the user journey', () => {
        // 1. Login
        cy.visit('/');
        cy.wait(1000);
        cy.get('input[type="text"]').type('12345678901', { delay: 100 });
        cy.get('input[type="password"]').type('1234', { delay: 100 });
        cy.wait(500);
        cy.contains('button', 'GİRİŞ YAP').click();

        // 2. Dashboard
        cy.url().should('include', '/dashboard');
        cy.wait(2000); // Show dashboard

        // 3. Appointments
        cy.contains('a', 'Randevu Al').click();
        cy.wait(1500);
        cy.get('select').select('Dahiliye');
        cy.wait(500);
        cy.get('input[placeholder="Doktor Adı"]').type('Dr. Ayşe Yılmaz', { delay: 50 });
        cy.get('input[type="date"]').type('2023-12-30');
        cy.get('input[type="time"]').type('09:00');
        cy.wait(1000);
        cy.contains('button', 'RANDEVU OLUŞTUR').click();
        cy.contains('Randevu başarıyla oluşturuldu!').should('be.visible');
        cy.wait(2000); // Show success
        cy.contains('button', 'Geri Dön').click();

        // 4. Prescriptions
        cy.wait(1000);
        cy.contains('a', 'Reçetelerim').click();
        cy.wait(3000); // Show prescriptions
        cy.contains('button', 'Geri Dön').click();

        // 5. Results
        cy.wait(1000);
        cy.contains('a', 'Sonuçlarım').click();
        cy.wait(3000); // Show results
    });
});
