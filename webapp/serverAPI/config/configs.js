var Configs = {
    port : 2000,
    debug : true,
    
    context_path: '/api',
    app_name: 'test_api',

    // logger
    log_path : '/logs/',
    log_leve : 'error',

    // cache manager
    // cache type: db, memcache, file
    cache_type : 'db',

    // session live time
    sessionLive: 60*60*1000,
    salt:   'test_api',
    login_action: 'user/login',

    // format
    formatLongDate: 'DD/MM/YYYY',
    formatShortDate: 'D/M/YY',

    // database
    dbconfig:   {
        connectionLimit : 10,
        host            : 'localhost',
        port            : '3306',
        user            : 'root',
        password        : '123456',
        database        : 'bvhd_test'
    }
};
module.exports = Configs;