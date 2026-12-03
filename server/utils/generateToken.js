import jwd from 'jsonwebtoken'

const generateToken = (id) => {
    return jwd.sign({id},process.env.JWD_SECRET,{
        expiresIn:'30d'
    })
}

export default generateToken