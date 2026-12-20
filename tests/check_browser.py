def watch(page, errors):
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('response', lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)


def verify(errors):
    assert not errors, errors
    print('0 console errors, 0 uncaught exceptions, 0 HTTP errors including 404')
