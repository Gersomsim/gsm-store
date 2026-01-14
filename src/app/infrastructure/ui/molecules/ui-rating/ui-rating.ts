import { Component, computed, input } from '@angular/core'

interface StarData {
	id: number
	fillPercentage: number
}

@Component({
	selector: 'app-ui-rating',
	imports: [],
	templateUrl: './ui-rating.html',
})
export class UiRating {
	rating = input<number>(0)
	maxStars = input<number>(5)
	size = input<number>(20)
	showRating = input<boolean>(false)

	stars = computed<StarData[]>(() => {
		const ratingValue = this.rating()
		const max = this.maxStars()
		const starsArray: StarData[] = []

		for (let i = 1; i <= max; i++) {
			const fillPercentage = Math.min(Math.max((ratingValue - (i - 1)) * 100, 0), 100)
			starsArray.push({
				id: i,
				fillPercentage: Math.round(fillPercentage),
			})
		}

		return starsArray
	})

	displayRating = computed(() => {
		return this.rating().toFixed(1)
	})
}
