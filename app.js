const formulario = document.querySelector("#cadastro");
const mensagem = document.querySelector("#mensagem");
const botao = formulario.querySelector("button");
const lista = document.querySelector("#lista-clientes");
const statusLista = document.querySelector("#status-lista");

async function carregarClientes() {
  statusLista.textContent = "Consultando clientes...";

  try {
    const resposta = await fetch(urlClientes);

    if (!resposta.ok) {
      throw new Error("Erro na consulta");
    }

    const clientes = await resposta.json();

    lista.replaceChildren();

    for (const cliente of clientes) {
      const item = document.createElement("li");
      const nome = document.createElement("strong");

      const p = cliente.plano;

      const dataBR = (data) => data.split("-").reverse().join("/");

      function linha(texto) {
        const div = document.createElement("div");

        div.textContent = texto;

        item.append(div);
      }

      nome.textContent = `#${cliente.id} — ${cliente.nome_completo}`;

      item.append(nome);

      linha(`${cliente.telefone} • ${cliente.email}`);

      linha(
        `${cliente.cidade}/${cliente.uf} • Cadastro em ${dataBR(cliente.data_cadastro)}`,
      );

      item.dataset.status = p?.situacao ?? "Sem plano";

      if (p) {
        const valor = (p.valor_centavos / 100).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        });

        let prazo = p.situacao;

        if (prazo === "Ativo") {
          prazo +=
            p.dias_restantes === 1
              ? " • Resta 1 dia"
              : ` • Restam ${p.dias_restantes} dias`;
        }

        linha(`${p.nome} • ${valor} • ${prazo}`);

        linha(
          `Vencimento ${dataBR(p.vencimento)} • Personal: ${p.tem_personal ? "Sim" : "Não"}`,
        );
      } else {
        linha("Sem plano cadastrado");
      }

      const abrir = document.createElement("button");

      abrir.type = "button";
      abrir.textContent = "Abrir ficha";

      abrir.onclick = () => {
        document.querySelector('[aria-controls="painel-pesquisa"]').click();

        document.querySelector("#busca-id").value = cliente.id;

        busca.requestSubmit();
      };

      item.append(abrir);
      lista.append(item);
    }

    statusLista.textContent = "Total de clientes: " + clientes.length;
  } catch {
    statusLista.textContent =
      "Falha ao atualizar a lista. Confira se o Flask está rodando.";
  }
}
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const cliente = Object.fromEntries(new FormData(formulario));
  botao.disabled = true;
  mensagem.textContent = "Salvando cadastro...";

  try {
    const resposta = await fetch(urlClientes, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente),
    });

    const dados = await resposta.json().catch(() => ({}));
    if (!resposta.ok) {
      mensagem.textContent =
        dados.erro || `Erro ${resposta.status} ao cadastrar.`;
      return;
    }

    mensagem.textContent = `Cadastro concluído! ${dados.nome_completo} recebeu o ID ${dados.id}.`;
    formulario.reset();
    await carregarClientes();
  } catch {
    mensagem.textContent =
      "Falha ao conectar com a API. Confira se o Flask está rodando.";
  } finally {
    botao.disabled = false;
  }
});
const urlClientes =
  location.protocol === "file:"
    ? "http://127.0.0.1:5000/clientes"
    : "/clientes";
const busca = document.querySelector("#buscar-cliente");
const ficha = document.querySelector("#ficha");
const edicao = document.querySelector("#editar-telefone");
const telefone = document.querySelector("#novo-telefone");
const aviso = document.querySelector("#aviso-busca");
const botaoBusca = busca.querySelector("button");
const botaoSalvar = edicao.querySelector("button");

busca.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const id = document.querySelector("#busca-id").value;

  ficha.hidden = true;
  botaoBusca.disabled = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(urlClientes + "/" + id);
    const cliente = await resposta.json();

    if (!resposta.ok) {
      aviso.textContent = cliente.erro;
      return;
    }

    ficha.dataset.id = cliente.id;

    document.querySelector("#nome-ficha").textContent =
      `#${cliente.id} - ${cliente.nome_completo}`;

    document.querySelector("#detalhes-ficha").textContent =
      `${cliente.email} | ${cliente.bairro}, ${cliente.cidade}/${cliente.uf} | Cadastro em ${cliente.data_cadastro}`;

    telefone.value = cliente.telefone;
    mostrarPlano(cliente.plano, cliente.opcoes);
    ficha.hidden = false;
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Falha ao consultar a API.";
  } finally {
    botaoBusca.disabled = false;
  }
});
edicao.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  botaoBusca.disabled = true;
  botaoSalvar.disabled = true;
  aviso.textContent = "Salvando...";

  try {
    const resposta = await fetch(
      `${urlClientes}/${ficha.dataset.id}/telefone`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          telefone: telefone.value,
        }),
      },
    );

    const dados = await resposta.json();

    aviso.textContent = dados.erro || dados.mensagem;

    if (resposta.ok) {
      ficha.hidden = true;
      await carregarClientes();
    }
  } catch {
    aviso.textContent = "Falha ao salvar o telefone.";
  } finally {
    botaoBusca.disabled = false;
    botaoSalvar.disabled = false;
  }
});
const botoesMenu = document.querySelectorAll("#menu button");
const paineis = document.querySelectorAll(".painel");

for (const botaoMenu of botoesMenu) {
  botaoMenu.addEventListener("click", () => {
    const destino = botaoMenu.getAttribute("aria-controls");
    if (destino === "painel-lista") {
      carregarClientes();
    }

    for (const painel of paineis) {
      painel.hidden = painel.id !== destino;
    }

    for (const opcao of botoesMenu) {
      opcao.setAttribute("aria-pressed", String(opcao === botaoMenu));
    }
  });
}
const formPlano = document.querySelector("#plano");
const campos = formPlano.elements;
const resumo = document.querySelector("#resumo-plano");

function mostrarPlano(p, opcoes) {
  formPlano.reset();

  campos.nome.replaceChildren(
    new Option(
      p ? "Manter plano atual" : "Escolha um plano",
      p ? "Manter" : "",
    ),
  );

  for (const nome of ["Mensal", "Trimestral", "Semestral", "Anual"]) {
    campos.nome.add(new Option(p ? "Renovar • " + nome : nome, nome));
  }

  campos.nome.onchange = () => {
    const item = opcoes[campos.nome.value] ?? p;

    campos.valor.value = item
      ? (item.valor_centavos / 100).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })
      : "";

    campos.fim.value = item?.vencimento ?? "";
  };

  campos.nome.onchange();

  campos.personal.checked = p?.tem_personal ?? false;

  if (!p) {
    resumo.textContent = "Sem plano cadastrado.";
    return;
  }
  const preco = (p.valor_centavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  let prazo = p.situacao;

  if (prazo === "Ativo") {
    prazo =
      p.dias_restantes === 1
        ? "Resta 1 dia"
        : `Restam ${p.dias_restantes} dias`;
  }

  resumo.textContent = `${p.nome} | ${preco} | ${prazo} | Personal: ${p.tem_personal ? "Sim" : "Não"}`;
}
formPlano.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  if (botaoSalvar.disabled) return;

  const botaoPlano = formPlano.querySelector("button");

  botaoPlano.disabled = true;
  botaoBusca.disabled = true;
  botaoSalvar.disabled = true;

  try {
    const resposta = await fetch(`${urlClientes}/${ficha.dataset.id}/plano`, {
      method: "PATCH",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        nome: campos.nome.value,
        vencimento: campos.fim.value,
        tem_personal: campos.personal.checked,
      }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      aviso.textContent = dados.erro;
      return;
    }

    mostrarPlano(dados.plano, dados.opcoes);
    aviso.textContent = "Plano salvo!";
    await carregarClientes();
  } catch {
    aviso.textContent = "Falha ao salvar o plano.";
  } finally {
    botaoPlano.disabled = false;
    botaoBusca.disabled = false;
    botaoSalvar.disabled = false;
  }
});

carregarClientes();
