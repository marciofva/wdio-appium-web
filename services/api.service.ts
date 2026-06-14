import { configEnv } from '../config/environment.ts'
import axios, { AxiosResponse } from 'axios'

interface Product {
    id: number
    name: string
    price: string
    brand: string
}

interface ProductsResponse {
    responseCode: number
    products: Product[]
}

class ApiService {
    public async getProductNames(): Promise<string[]> {
        try {
            const response: AxiosResponse<ProductsResponse> = await axios.get(
                `${configEnv.apiUrl}/productsList`,
            )

            return response.data.products.map((product) => product.name)
        } catch (error) {
            console.error('API error to retrieve products', error)
            throw error
        }
    }
}

export default new ApiService()
