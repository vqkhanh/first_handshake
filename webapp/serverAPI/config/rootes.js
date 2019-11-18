var Rooters = [];
/************ root for user */
Rooters['users'] = [];
Rooters['users/(:any)'] = [];

Rooters['users/(:any)']['get'] = 'user/find/$1'; // get one user by id
Rooters['users']['get'] = 'user/find';  // get all user

Rooters['users/find'] = [];
Rooters['users/find']['post'] = 'user/find'; // get users with post param

Rooters['users/(:any)']['post'] = 'user/save/$1'; // add user
Rooters['users']['post'] = 'user/save'; // add multi user

Rooters['users/(:any)']['put'] = 'user/update/$1'; // update user
Rooters['users']['put'] = 'user/update'; // update multi users

Rooters['users/(:any)']['delete'] = 'user/delete/$1'; // delete user
Rooters['users']['delete'] = 'user/delete'; // delete multi users
/************ END root for user */

module.exports = Rooters;