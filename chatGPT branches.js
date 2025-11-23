setTimeout(function() {

	// create html btn
	const container = document.createElement('div');
	container.className = 'TreeWrap';
	container.innerHTML = `
    <div class="MessTree">
	<div class="MessTreeHeader">Ветки (0)</div>
	<div class="MessTreeBody"></div>
    </div>
	`;
	document.body.appendChild(container);
	
	// create css btn
	const style = document.createElement('style');
	style.textContent = `
	.TreeWrap {
	    position: absolute;
	    top: 2px;
	    left: 0;
	    right: 0;
	    margin: 0 auto;
	    display: flex;
	    flex-direction: row;
	    width: 350px;
	    justify-content: space-between;
	    gap: 10px;
	    z-index: 9999;
	}
	.MessTree {
	    width: 350px;
	    height: 47px;
	    box-sizing: border-box;
	}
	.MessTreeHeader {
	    display: flex;
	    height: 100%;
	    width: 100%;
	    align-items: center;
	    cursor: pointer;
	    padding-left: 15px;
    	border-radius: 10px;
    	transition: .2s;
	}
	.MessTreeHeader:hover {
			background: #424242;
			transition: .2s;
	}
	.MessTreeBody {
	    height: 0px;
	    overflow: hidden;
	    transition: .2s;
	    box-sizing: border-box;
	}
	.MessTreeStick {
			overflow: hidden;
			margin-top: 5px;
	    padding: 10px 10px;
	    white-space: nowrap;
	    text-overflow: ellipsis;
    	background: #424242;
	    cursor: pointer;
	    border-radius: 10px;
	}
	`;
	document.head.appendChild(style);
	
	// open btn
	document.querySelector('.MessTree .MessTreeHeader').addEventListener('click', function() {
		markup()
	  block = this.nextElementSibling
	  if (block.style.height){
	      block.style.height = null
	  } else {
	      block.style.height = block.scrollHeight + "px"
	  } 
	})
	
	queue = []
	function markup() {
		queue = [], num = 0
		document.querySelectorAll('article').forEach(el => {
		  block = el.querySelector('.z-0.flex.justify-end')
		  if (block != null && block.querySelector('button[aria-label="Next response"]') != null) {
			textBlock = el.querySelector('.user-message-bubble-color')
			textBlock.style.background = '#969696d9'
			queue.push([el,textBlock.innerText, num++])
		  }
		})
		
		// add elements to MessTreeStick
		document.querySelector('.MessTree .MessTreeBody').innerHTML = ''
		for (let i = 0; i < queue.length; i++) {
			document.querySelector('.MessTree .MessTreeBody').innerHTML += `<div class="MessTreeStick" dataset="${queue[i][2]}">${queue[i][1]}</div>`
		}
		document.querySelector('.MessTreeHeader').innerText = `Ветки (${queue.length})`
		
		// scroll to DOM
		document.querySelectorAll('.MessTree .MessTreeBody .MessTreeStick').forEach(item => {
			item.addEventListener('click', function() {
				id = this.getAttribute('dataset')
				for (let i = 0; i < queue.length; i++) {
					if (queue[i][2] == id){
						queue[i][0].scrollIntoView({ behavior: 'smooth' })
					}
				}
				block = document.querySelector('.MessTree .MessTreeBody')
				if (block.style.height){
	      	block.style.height = null
			  } else {
		      block.style.height = block.scrollHeight + "px"
			  }
			})
		})
		
		console.log(queue)
	}
	
}, 3000);