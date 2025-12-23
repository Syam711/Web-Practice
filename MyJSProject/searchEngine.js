export default class SearchEngine{
    SearchEngine(){

    }
    search(products, pattern=''){
        res = products.filter((product)=>{
            if (product.title.includes(pattern)) return true
            else if (product.category.includes(pattern)) return true
            else return false
        })

        return (res.length()==0) ? null : res;
    }
    filterByCategory(products, category){
        res = products.filter((product)=>{
            return (product.category === category)
        })
        return (res.length()==0) ? null : res;
    }
    filterByPrice(products, from, to){
        res = products.filter((product)=>{
            return (from <= product.price <= to)
        })
        return (res.length()==0) ? null : res;
    }
    filterByRating(products, rating){
        res = products.filter((product)=>{
            return (product.rating >= rating)
        })
        return (res.length()==0) ? null : res;
    }
}