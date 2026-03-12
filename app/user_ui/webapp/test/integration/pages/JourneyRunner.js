sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"userui/test/integration/pages/UsersList",
	"userui/test/integration/pages/UsersObjectPage"
], function (JourneyRunner, UsersList, UsersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('userui') + '/test/flpSandbox.html#userui-tile',
        pages: {
			onTheUsersList: UsersList,
			onTheUsersObjectPage: UsersObjectPage
        },
        async: true
    });

    return runner;
});

