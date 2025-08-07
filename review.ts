class Review {
    userSatisfaction: number; 

    public constructor(userSatisfaction: number) {
        this.userSatisfaction = userSatisfaction;
    }

    public getReview() {
        return this.userSatisfaction;
    }
}

function reviewFeedback(review: number) {
    if(!review) {
        console.log('Você não adicionou nenhuma review');
        return
    }

    if(review > 3) {
        console.log('Você deixou uma avaliação positiva');
        return
    } else {
        console.log('Você deixou uma avaliação negativa');
    }
}

const review = new Review(5);
reviewFeedback(review.getReview());