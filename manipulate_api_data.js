// TODO: Fetch all books and use filter() to keep only the Fantasy books
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")

.then(function (res) {
  return res.json()
})
.then(function (res) {
  const fantasyBooks = res.books.filter(function (book) {
    return book.genre ==="Fantasy";
  });
  console.log(fantasyBooks);
  
});

// TODO: Use sort() to order the books by rating, highest first
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")

.then(function (res) {
  return res.json()
})
.then(function (res) {
  const sortedBooks = res.books.sort(function (a, b) {
    return b.rating - a.rating;
  });
  console.log(sortedBooks);
  
});

// TODO: Use find() to get the first book published before 1950
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")

.then(function (res) {
  return res.json()
})
.then(function (res) {
  const oldBook = res.books.find(function (book) {
    return book.year < 1950;
  });
  console.log(oldBook);
  
});

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")

.then(function (res) {
  return res.json()
})
.then(function (res) {
  const totalPages = res.books.reduce(function (total, book) {
    return total + book.pages;
  }, 0);
  const average = (totalPages / res.books.length).toFixed(1);
  console.log(average);
  
});

// TODO: Fetch the authors and add an authorName property to each book using its authorId
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")

.then(function (res) {
  return res.json()
})
.then(function (res) {
  const author = res.authors.find(function (person) {
    return person.id === 2;
  });
  console.log(author);
  
});
// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")

.then(function (res) {
  return res.json()
})
.then(function (res) {
  
  const result = res.books.filter(function (author) {
    return author.authorId === 6;
  });
  console.log(result);
  
});

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
async function getloans(memberId) {
  const res = await fetch("https://matthew-dean-brown.github.io/lifechoices_api/");
  const data = await res.json();

  const memberLoans = data.loans.filter(loan => loan.memberId === memberId);
  console.log(`member ${memberId} took ${memberLoans.length}`)
  return memberLoans.length;
  
}
getloans(5);