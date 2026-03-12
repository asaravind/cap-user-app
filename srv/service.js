module.exports = (srv) => {

    const {Audit} = cds.entities ('demo.user');

    srv.before ('CREATE', 'Audit', async (req) => {
        const reqAudit = req.data;
        if (reqAudit.users_ID === undefined || reqAudit.roles_ID === undefined)
            return req.error (400, 'user or role is invalid');


        // Use a single query to get the count using DB-native functions
        const result = await SELECT.one.from(Audit)
            .columns('count(ID) as total')
            .where`users_ID = ${reqAudit.users_ID} and date(createdAt) = CURRENT_DATE`;

        if (result.total >= 2) {
            return req.error(429, `Usage limit exceeded for today.`);
        }
            
    })

}