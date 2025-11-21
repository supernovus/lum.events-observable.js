// Tests of observable API (compatibility wrapper)

const {plan,run} = require('./inc/observable');
const {makeObservable} = require('../lib/observable')
const t = require('@lumjs/tests').new({module, plan});
// TODO: change canLock once locking is fixed
const testOpts = { appendEvent: true, canLock: false }
run(t, makeObservable, testOpts);

// All done.
t.done();
