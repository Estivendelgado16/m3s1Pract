const URL = 'http://localhost:3000'

export async function api(path, options = {}) {
    const res = await fetch(URL + path, {
        headers: {'content-Type': 'application-json'}
    })

}